#!/bin/sh
# Marca uma versão nova: o app instalado detecta e se atualiza sozinho.
V=$(TZ=America/Sao_Paulo date +%Y.%m.%d-%H%M)
sed -i "s/const APP_VERSION='[^']*'/const APP_VERSION='$V'/" index.html
echo "{\"v\":\"$V\"}" > version.json
echo "Versão $V"
