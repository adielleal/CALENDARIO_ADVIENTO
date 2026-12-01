# Un diciembre para ti 🎄

Calendario de Adviento romántico con 24 cartas, hecho con HTML, CSS y JavaScript puro.
No necesita internet para funcionar (las tipografías de Google Fonts son opcionales: sin conexión se usan fuentes del sistema), ni base de datos, ni instalar nada.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La estructura de la página |
| `styles.css` | Todo el diseño: colores, animaciones, adaptación a celular |
| `script.js` | La lógica: desbloqueos, progreso, ventana de la carta, nieve |
| `cartas.js` | Las 24 cartas (aquí se editan los textos) |
| `README.md` | Esta guía |

## Cómo probarla en Visual Studio Code

1. Abre la carpeta `Calendario-Adviento` en VS Code.
2. Instala la extensión **Live Server** (si no la tienes).
3. Clic derecho en `index.html` → **Open with Live Server**.

## Modo de prueba

Al inicio de `script.js` está esta configuración:

```javascript
const CONFIG = {
  MODO_PRUEBA: true,
  ANIO: 2026
};
```

- `MODO_PRUEBA: true` → todos los días están desbloqueados, para ver las 24 cartas.
- `MODO_PRUEBA: false` → se aplican las fechas reales.

**Antes de publicar o de enviarle el enlace, cambia `MODO_PRUEBA` a `false`.**

### Fechas reales de desbloqueo

- Día 1 → se abre desde el **30 de noviembre**.
- Día 2 → 2 de diciembre, día 3 → 3 de diciembre, y así hasta el día 24 → 24 de diciembre.
- Los desbloqueos se calculan con la hora y la fecha del dispositivo de quien abre la página.
- `ANIO` es el año de los desbloqueos. Si algún día reutilizas la página en otro año, cambia ese número.

## Cómo editar una carta

Abre `cartas.js`. Cada carta se ve así:

```javascript
{
  numero: 1,
  intro: "La primera palabra de hoy es:",
  titulo: "Creatividad",
  texto: [
    "Primer párrafo...",
    "Segundo párrafo (opcional)..."
  ]
}
```

- Cada texto entre comillas es un párrafo. Para agregar otro párrafo, añade una coma y otro texto entre comillas.
- Si dentro del texto quieres usar comillas dobles, escríbelas así: `\"`.
- Debe haber **exactamente 24 cartas**, en orden. Si falta alguna, la página muestra un aviso y revisa la consola (F12).

## Progreso guardado

Los días abiertos se guardan en el navegador (`localStorage`), así que no se pierden al cerrar la página.
Se guardan por navegador y por dispositivo: si la abre en otro teléfono, empezará de cero.

Para empezar de cero mientras pruebas: en el navegador pulsa F12 → pestaña **Application** (o **Almacenamiento**) → **Local Storage** → borra la clave `un-diciembre-para-ti:dias-abiertos` y recarga.

## Cómo publicarla en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `un-diciembre-para-ti`).
2. Sube los 5 archivos a la raíz del repositorio (`index.html` debe quedar suelto, no dentro de otra carpeta).
3. Ve a **Settings → Pages**.
4. En **Source** elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
5. Después de uno o dos minutos, GitHub te mostrará el enlace de la página.

Ten presente que, si el repositorio es público, cualquiera con el enlace podría leer las cartas, incluso las de días que aún están bloqueados (el bloqueo es visual y las cartas están dentro de `cartas.js`). Si quieres evitarlo, mantén el repositorio privado si tu plan de GitHub permite Pages en repositorios privados, o comparte el enlace solo con ella.

## Lista de comprobación antes de entregarla

- [ ] `MODO_PRUEBA` está en `false`.
- [ ] Probé la página en el celular.
- [ ] Revisé las 24 cartas con el modo de prueba antes de desactivarlo.

Con mucho amor ❤️