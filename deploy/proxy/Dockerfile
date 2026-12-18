# Caddy with the Vercel DNS module, so it can prove domain ownership via DNS
# (needed because the server is only reachable over Tailscale).
FROM caddy:2-builder AS build
# shortcut: pinned to an untagged commit (v0.0.2 does not build with current
# Caddy); switch to a release tag once caddy-dns/vercel publishes one.
RUN xcaddy build --with github.com/caddy-dns/vercel@90ab6e6ed7835757bc5caf78168456c461d54b74

FROM caddy:2-alpine
COPY --from=build /usr/bin/caddy /usr/bin/caddy
