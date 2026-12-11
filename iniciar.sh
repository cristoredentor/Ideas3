#!/usr/bin/env bash
# Abre «Ideas en el tiempo». Uso: ./iniciar.sh   ó   ./iniciar.sh --servidor
cd "$(dirname "$0")"
if [ "$1" = "--servidor" ]; then
  (sleep 1; xdg-open "http://localhost:8000" >/dev/null 2>&1) &
  exec python3 -m http.server 8000
else
  xdg-open "index.html" >/dev/null 2>&1 || echo "Abre $(pwd)/index.html en tu navegador"
fi
