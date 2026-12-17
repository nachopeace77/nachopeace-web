#!/usr/bin/env python3
"""Actualiza public/data/tracks.json con las canciones de la playlist de Spotify (en el mismo orden).

Sin llaves ni contraseñas: lee la página pública del reproductor de la playlist y completa
las carátulas con el servicio oEmbed de Spotify. Si algo falla, NO toca el archivo actual.
"""
import json, os, re, subprocess, sys, tempfile, time, urllib.request, urllib.parse

PLAYLIST = "1dBrJtTiDKm5ZXLec3M6um"
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "data", "tracks.json")
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}


def get(url, tries=3):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
                return r.read().decode("utf-8")
        except Exception as e:  # noqa
            if i == tries - 1:
                raise
            time.sleep(2 * (i + 1))


def from_embed():
    html = get(f"https://open.spotify.com/embed/playlist/{PLAYLIST}")
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', html, re.S)
    if not m:
        raise RuntimeError("No se encontró __NEXT_DATA__ en la página del reproductor")
    data = json.loads(m.group(1))
    entity = data["props"]["pageProps"]["state"]["data"]["entity"]
    items = entity.get("trackList") or []
    out = []
    for it in items:
        uri = it.get("uri", "")
        mm = re.match(r"spotify:track:([A-Za-z0-9]{22})$", uri)
        if not mm:
            continue
        t = {"id": mm.group(1), "title": (it.get("title") or "").strip(), "artists": (it.get("subtitle") or "").replace("\xa0", " ").strip()}
        ap = it.get("audioPreview") or {}
        if ap.get("url"):
            t["preview"] = ap["url"]          # muestra de audio de Spotify (suena al instante con un toque)
        out.append(t)
    return out


def cover_for(tid):
    url = "https://open.spotify.com/oembed?url=" + urllib.parse.quote(f"https://open.spotify.com/track/{tid}", safe="")
    try:
        return json.loads(get(url, tries=2)).get("thumbnail_url", "")
    except Exception:
        return ""


TARGET_RMS = -12.0  # volumen objetivo de las muestras (dB RMS): parejo y sin procesar el sonido


def gain_for(url):
    """Ganancia (dB, -3 a 9) para igualar el volumen de una muestra con ffmpeg. None si no se pudo medir."""
    try:
        with tempfile.NamedTemporaryFile(suffix=".mp3") as f:
            f.write(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read()); f.flush()
            r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f.name, "-af", "volumedetect", "-f", "null", "-"],
                               capture_output=True, text=True, timeout=60)
        m = re.search(r"mean_volume:\s*(-?[\d.]+) dB", r.stderr)
        pk = re.search(r"max_volume:\s*(-?[\d.]+) dB", r.stderr)
        if not m:
            return None
        g = TARGET_RMS - float(m.group(1))
        g = min(g, (-float(pk.group(1)) - 0.3) if pk else 0.0)   # ganancia pura: nunca pasa de 0 dB en picos (sin limitador, sin distorsión)
        return round(max(-8.0, g), 1)
    except Exception:
        return None


def main():
    tracks = from_embed()
    if len(tracks) < 5:
        print("Muy pocas canciones leídas; no se actualiza.", file=sys.stderr)
        return 1
    try:
        old = {t["id"]: t for t in json.load(open(OUT, encoding="utf-8")).get("tracks", [])}
    except Exception:
        old = {}
    for t in tracks:
        prev = old.get(t["id"], {})
        t["cover"] = prev.get("cover") or cover_for(t["id"])
        if t.get("preview"):
            g = prev.get("gain")
            if g is None:
                g = gain_for(t["preview"])
            if g is not None:
                t["gain"] = g
    # Solo reescribe si cambió la lista o el orden (evita commits y publicaciones vacías)
    try:
        cur = json.load(open(OUT, encoding="utf-8"))
        if cur.get("tracks") == tracks:
            print("Sin cambios.")
            return 0
    except Exception:
        pass
    new = {"updated": time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime()), "playlist": f"https://open.spotify.com/playlist/{PLAYLIST}", "tracks": tracks}
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(new, f, ensure_ascii=False, indent=1)
    print(f"Actualizadas {len(tracks)} canciones.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
