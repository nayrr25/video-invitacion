# Video de Revelación de Género

Video vertical cinematográfico de 50 segundos hecho en Remotion.

## Contenido

- Formato base: 1080x1920, 30 fps, 50 segundos.
- Exportación 4K vertical: `npm run render:4k` produce 2160x3840.
- Música: cama acústica original generada localmente, no imita una canción existente.
- Voz: guía generada con voz local de macOS en español de México.

## Comandos

```bash
npm install
npm run studio
npm run render:4k
```

El video exportado queda en `out/revelacion-genero-4k.mp4`.

Para reemplazar audio:

- Música: `public/audio/original-acoustic-bed.wav`
- Voz en off: `public/audio/voiceover-es-mx.aiff`
