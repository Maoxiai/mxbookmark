<div align="center">
  <img src="./assets/logo.png" width="160" alt="Logotipo de MxBookmark" />
  <h1>MxBookmark · Gestor de marcadores con IA</h1>
  <p><strong>El gestor de marcadores con IA que vive en el panel lateral de Chrome.</strong></p>
</div>

**Idiomas:** [简体中文](./README.md) | [English](./README.en.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [한국어](./README.ko.md) | **Español** | [Français](./README.fr.md) | [Deutsch](./README.de.md) | [Русский](./README.ru.md) | [Türkçe](./README.tr.md)

MxBookmark es una extensión local-first para el panel lateral de Chrome. Describe cómo quieres organizar tus marcadores, revisa el plan propuesto y aplícalo de forma segura con copias locales y deshacer en un clic.

## Funciones

- **Organización con IA en todas las ubicaciones:** Funciona con la barra de marcadores, otros marcadores y marcadores móviles, y permite mover elementos a la barra de marcadores o mantenerlos en su ubicación original.
- **Vista previa antes de aplicar:** Revisa movimientos, cambios de nombre, carpetas nuevas y eliminaciones.
- **Deshacer seguro:** Los movimientos entre ubicaciones pueden volver a su carpeta original.
- **Bandeja de entrada:** Genera títulos y carpetas recomendadas para marcadores recientes y aplícalos individualmente o en lote.
- **Diagnóstico:** Detecta duplicados, enlaces similares, parámetros de seguimiento, errores 404, opciones HTTPS y carpetas vacías.
- **Análisis y exportación:** Puntuación de salud, dominios, estadísticas de carpetas y antigüedad, con exportación CSV/JSON.
- **Papelera local:** Restaura elementos eliminados o deja que caduquen automáticamente.
- **Nueve idiomas de interfaz:** chino simplificado, English, 日本語, 한국어, Español, Français, Deutsch, Русский y Türkçe.
- **BYOK:** Compatible con Google Gemini, OpenAI, Anthropic, xAI, Groq y DeepSeek; las claves y los datos se guardan localmente.

## Compilar y cargar

```bash
pnpm install
pnpm run build
```

Abre chrome://extensions/, activa el **modo desarrollador**, pulsa **Cargar descomprimida** y selecciona .output/chrome-mv3. El ZIP de Chrome publicado en GitHub Releases contiene la extensión compilada para subir a Chrome Web Store o cargar localmente; no es código fuente.

## Ejemplos de IA

```text
Organiza todos los marcadores de la barra, otros marcadores y marcadores móviles en carpetas temáticas dentro de la barra de marcadores.
```

```text
Organiza solo los marcadores móviles por tema y mantenlos en Marcadores móviles.
```

## Privacidad

No hay cuentas, servidor propio, analítica ni telemetría. Las claves API, ajustes, papelera, sugerencias pendientes y copias de deshacer permanecen en el almacenamiento local del navegador. Los metadatos solo se envían al proveedor de IA elegido cuando inicias una función de IA. Consulta [PRIVACY.md](./PRIVACY.md) y [LICENSE](./LICENSE).
