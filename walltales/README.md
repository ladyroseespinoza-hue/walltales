# Walltales — Roadmap Infinito

## Despliegue rápido (elige una opción)

### Opción A: Vercel (recomendado, gratis)
1. Ve a https://vercel.com y crea una cuenta gratuita
2. Haz clic en "Add New Project" → "Import from..." → **sube esta carpeta**
   - O usa el drag & drop del ZIP completo
3. Vercel detecta automáticamente que es React
4. Haz clic en **Deploy** — en 2 minutos tendrás tu link

### Opción B: Netlify (también gratis)
1. Ve a https://app.netlify.com
2. Arrastra y suelta esta carpeta en la zona "Deploy manually"
   - Primero corre `npm install && npm run build` localmente
   - Luego arrastra la carpeta `build/` generada
3. Netlify te da un link inmediatamente

### Opción C: Local
```bash
npm install
npm start
```
Abre http://localhost:3000

## Dependencias principales
- react ^18.2.0
- recharts ^2.12.7
- canvas-confetti ^1.9.2
