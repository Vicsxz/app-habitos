#!/usr/bin/env bash
# Gera os PNGs de ícone e splash a partir dos SVGs em assets/logo.
# Precisa do rsvg-convert (sudo apt install librsvg2-bin).
set -euo pipefail

converter() {
  rsvg-convert -w 1024 -h 1024 "assets/logo/$1.svg" -o "assets/$1.png"
}

converter icon
converter adaptive-icon
converter splash-icon
converter splash-icon-dark
