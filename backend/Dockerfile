# Basis-Image mit Python
FROM python:3.12.11-bookworm

ENV HTTP_PROXY=http://webproxy.westlotto.de
ENV HTTPS_PROXY=http://webproxy.westlotto.de

# Arbeitsverzeichnis im Container
WORKDIR /app

# Systemabhängigkeiten installieren
RUN apt-get update
RUN apt-get install -y build-essential libpq-dev
RUN rm -rf /var/lib/apt/lists/*

# Requirements installieren
COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

# Projektdateien kopieren
COPY . .

# Port öffnen
EXPOSE 8000

# Startbefehl
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

