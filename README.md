# Cinefin Desktop

Cliente de escritorio para **Jellyfin** (con integración opcional e independiente para **Elementum**) empaquetado con **Electron** bajo licencia **GNU GPL v3.0**.

## Descargas
Los instaladores se generan automáticamente en cada release de GitHub Actions:
- **Linux**: `Cinefin-Linux-<version>-amd64.deb` (`sudo dpkg -i Cinefin-Linux-*.deb`)
- **Windows**: `Cinefin-Windows-Setup-<version>.exe` (instalador NSIS)

## Desarrollo local
```bash
npm install
npm start
```

## Compilar paquetes
```bash
npm run dist:linux   # genera .deb en dist/
npm run dist:win     # genera .exe en dist/
```

## Atajos
- `F11`: pantalla completa
