# Basis-Image mit Node.js
FROM node:18


ENV HTTP_PROXY=http://webproxy.westlotto.de
ENV HTTPS_PROXY=http://webproxy.westlotto.de

# Arbeitsverzeichnis im Container
WORKDIR /app

# Abhängigkeiten installieren
COPY package*.json ./
RUN npm cache clean --force && npm install

# Projektdateien kopieren
COPY . .

# Port öffnen (Standard für Vite)
EXPOSE 5173

# Startbefehl für Entwicklung
CMD ["npm", "run", "dev", "--", "--host" ]
