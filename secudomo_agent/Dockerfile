# SecuDomo Agent — Home-Assistant-Add-on. Der Supervisor baut dieses Image beim
# Installieren und bei jedem Update selbst (kein `image:` in config.yaml). agent.mjs ist der
# gebündelte Agent (esbuild); er liegt erst im veröffentlichten Add-on-Repository neben
# dieser Datei, nicht im Monorepo.
FROM node:22-alpine

ENV NODE_ENV=production
WORKDIR /app
COPY agent.mjs ./agent.mjs

# Der Supervisor startet das Add-on mit `init: false`: Node ist PID 1.
CMD ["node", "agent.mjs"]
