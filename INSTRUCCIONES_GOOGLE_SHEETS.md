# 📊 Instrucciones para conectar Google Sheets

## Paso 1: Crear la Google Sheet

Crea una hoja de cálculo en Google Sheets con las siguientes columnas:

| Código | Nombre Colegio | Nivel | Participante |
|--------|----------------|-------|--------------|
| 01 | Columbus School | Nivel 1 | Federico Bedoya Correa |
| 01 | Columbus School | Nivel 1 | Ignacio Parra Schuler |
| 01 | Columbus School | Nivel 2 | Agustín Borda Azcárate |
| 02 | Canadiense | Nivel 2 | Susana Urrea Pérez |
| ... | ... | ... | ... |

**Importante:**
- La primera fila debe tener los encabezados: `Código`, `Nombre Colegio`, `Nivel`, `Participante`
- Cada participante debe estar en una fila separada
- Los niveles deben ser: `Nivel 1`, `Nivel 2`, `Nivel 3`, o `Nivel 4`
- Los códigos deben tener el formato: `01`, `02`, `03`, etc. (con cero adelante)

## Paso 2: Publicar la Google Sheet

1. En tu Google Sheet, ve a **Archivo** → **Compartir** → **Publicar en la web**
2. En "Vínculo", selecciona:
   - **Documento completo** o la hoja específica
   - Formato: **Valores separados por comas (.csv)**
3. Haz clic en **Publicar**
4. Copia la URL que aparece (será algo como: `https://docs.google.com/spreadsheets/d/e/...`)

## Paso 3: Configurar el sitio web

1. Abre el archivo `index.html`
2. Busca la línea que dice:
   ```javascript
   const GOOGLE_SHEET_URL = 'TU_URL_AQUI';
   ```
3. Reemplaza `'TU_URL_AQUI'` con la URL que copiaste en el paso anterior:
   ```javascript
   const GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/...';
   ```
4. Guarda el archivo
5. Sube los cambios a Netlify

## ✅ ¡Listo!

Ahora cada vez que alguien entre al sitio web, se cargarán automáticamente los datos más recientes de tu Google Sheet.

**Para hacer cambios:**
- Solo edita la Google Sheet (agregar/eliminar/modificar participantes)
- Los cambios se verán reflejados automáticamente en el sitio web
- No necesitas volver a subir nada a Netlify

## 🔄 Actualizar datos manualmente

Si quieres forzar una recarga de los datos sin recargar la página completa, puedes agregar este botón en el sitio o simplemente recargar la página (F5).

---

**Nota:** Si no configuras la URL de Google Sheets, el sitio seguirá funcionando con los datos actuales que están en el código.
