# Re:Task — Portfolio Site

Portfolio statis ini menggunakan SvelteKit, Svelte, dan Bun. Halaman Home dan
About diprerender saat build, sehingga hasilnya langsung bisa disajikan sebagai
file statis.

## Development

```sh
bun install --frozen-lockfile
bun run dev
```

Buka URL lokal yang dicetak Vite.

## Build

```sh
bun run build
```

Hasil statis berada di `build/`.

## Docker / Podman

Bangun dan jalankan container Nginx:

```sh
docker compose up --build
# atau
podman-compose up --build
```

Buka `http://localhost:8000`. Untuk menghentikan container, jalankan `docker
compose down` atau `podman-compose down`.

## Vercel

`vercel.json` mengatur build Bun dan output statis `build/`. Pada project Vercel
yang sebelumnya memakai preset **Container**, ubah Framework Preset ke **Other**
dan pastikan build command `bun run build` serta output directory `build`.
Setelah itu deploy dengan `vercel --prod` atau push ke branch yang terhubung.
