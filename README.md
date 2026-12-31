# Mavwu Games

The front door for Mavwu's original web games. The hub is independent of the games it lists.

## Production routes

| URL | Upstream | Repo |
|---|---|---|
| https://play.mavwu.com/ | hub (127.0.0.1:8087) | mavwu/Mavwu-Games |
| https://play.mavwu.com/decompress | game (127.0.0.1:8088) | mavwu/Happy-New-Year-Game-Release-Decompress-2027 |
| https://play.mavwu.com/decompress/api/... | game (127.0.0.1:8088) | same game repo |

The exact /decompress link redirects to /decompress/ so relative assets and API URLs resolve properly. Retain the path prefix in the proxy.

## VPS deployment

1. Point the DNS A/AAAA record for play.mavwu.com to your VPS as appropriate. Configure HTTPS using your existing reverse proxy.
2. Clone this repository and the Decompress repository separately onto the VPS.
3. In the Decompress repository, update to main and create/edit its .env:

```dotenv
PUBLIC_ORIGIN=https://play.mavwu.com
GAME_BASE_PATH=/decompress
```

Start or redeploy Decompress without removing its existing SQLite volume: `docker compose up -d --build`. Its Compose service exposes host loopback port 8088, container port 8080.

4. In this hub repository, run `docker compose up -d --build`. The hub has no database and needs no environment variables. Compose exposes host loopback port 8087, container port 8080.

5. Verify both services:

```sh
curl http://127.0.0.1:8087/health
curl http://127.0.0.1:8088/health
curl -I http://127.0.0.1:8088/decompress
```

6. Put the locations from `nginx.proxy.example.conf` in the existing HTTPS virtual host for play.mavwu.com. The shared public proxy must route /decompress and /decompress/ to Decompress **without stripping the path prefix**, and everything else to the hub. Test and reload the configuration through your existing VPS process.

If using a Docker deployment dashboard, create two independent applications. Use the included Dockerfiles/Compose files, and choose the equivalent path-based routing rules on its existing ingress proxy rather than running a second conflicting proxy. Do not assign the same unqualified host to both applications. If your proxy runs in Docker, route to the appropriate service on a shared proxy network at container port 8080, rather than using its own container's loopback address. The host-loopback Nginx example assumes Nginx runs directly on the host.

7. Check https://play.mavwu.com/, launch Decompress, finish a Chaos run and check the Leaderboard.

## Local preview

No dependencies beyond Node 22+ are needed. Use `npm run dev` for the hub alone. To run the game independently, launch Decompress using `GAME_BASE_PATH=/decompress COOKIE_SECURE=0 PORT=8088 npm run dev`. Then run the hub with `GAME_UPSTREAM=http://127.0.0.1:8088 npm run dev`.

One-process development preview can launch the sibling game's server:
```sh
GAME_ENTRY=../Happy-New-Year-Game-Release-Decompress-2027/server.cjs GAME_UPSTREAM=http://127.0.0.1:8088 npm run dev
```
Only use this helper with your trusted local checkout; production uses the Nginx container.

## Tests and architecture

```sh
npm test
```
Static assets, game link, proxy path/query preservation and unknown paths are tested. Browser preview also tested clicking through to the real game at /decompress/, loading the leaderboard, verifying a ranked run, and returning to the hub. Docker images, DNS/TLS and VPS ingress still require deployment verification.

The site consists of a small responsive HTML page, CSS, and original Canvas cover art. To add a new game, add its card here and configure a matching location in the reverse proxy. Each game retains its own repository, internal runtime and release schedule.
