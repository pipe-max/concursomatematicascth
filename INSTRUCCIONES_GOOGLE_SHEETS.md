# 📊 Instrucciones para conectar Google Sheets con Apps Script

## 🎯 Tu hoja actual está perfecta

No necesitas cambiar nada en tu Google Sheet. El script se adaptará a tu estructura actual con columnas:
- Nivel (columna A)
- Nombre (columna B)
- Apellidos completos (columna C)
- Institución educativa (columna D)

## Paso 1: Crear el Apps Script

1. Abre tu Google Sheet: **ClasifiCados semifinal Emmy 2025**
2. Ve a: **Extensiones** → **Apps Script**
3. Se abrirá una nueva pestaña con el editor de Apps Script
4. **Borra todo** el código que aparece por defecto
5. Abre el archivo `Google_Apps_Script.js` que está en tu carpeta
6. **Copia TODO el código** de ese archivo
7. **Pega** el código en el editor de Apps Script
8. Haz clic en **💾 Guardar** (o presiona Ctrl+S / Cmd+S)
9. Dale un nombre al proyecto (ej: "API Concurso Matemáticas")

## Paso 2: Implementar como Aplicación Web

1. En el editor de Apps Script, haz clic en **Implementar** (arriba a la derecha)
2. Selecciona **Nueva implementación**
3. Junto a "Selecciona el tipo", haz clic en el ⚙️ y selecciona **Aplicación web**
4. Configura lo siguiente:
   - **Descripción:** "API para sitio web concurso" (opcional)
   - **Ejecutar como:** **Yo** (tu cuenta)
   - **Quién tiene acceso:** **Cualquier usuario**
5. Haz clic en **Implementar**
6. La primera vez te pedirá autorizar permisos:
   - Haz clic en **Revisar permisos**
   - Selecciona tu cuenta de Google
   - Haz clic en **Avanzado**
   - Haz clic en **Ir a [nombre del proyecto] (no seguro)**
   - Haz clic en **Permitir**
7. **¡IMPORTANTE!** Copia la **URL de la aplicación web** que aparece
   - Será algo como: `https://script.google.com/macros/s/AKfycby.../exec`

## Paso 3: Configurar el sitio web

1. Abre el archivo `index.html`
2. Busca la línea (cerca del inicio del `<script>`):
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = 'TU_URL_AQUI';
   ```
3. Reemplaza `'TU_URL_AQUI'` con la URL que copiaste:
   ```javascript
   const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```
4. **Guarda** el archivo
5. Sube los cambios a Netlify

## ✅ ¡Listo!

Ahora cada vez que alguien entre al sitio web:
- Se cargarán automáticamente los datos más recientes de tu Google Sheet
- Los colegios se asignarán códigos automáticamente en orden alfabético (01, 02, 03...)
- Los nombres completos se crearán combinando Nombre + Apellidos

## 🔄 Hacer cambios

**Para agregar o modificar participantes:**
1. Edita tu Google Sheet normalmente
2. Agrega nuevas filas con: Nivel, Nombre, Apellidos, Colegio
3. Los cambios se verán **inmediatamente** en el sitio web (sin necesidad de redesplegar en Netlify)
4. Solo recarga la página web (F5)

## 🧪 Probar el script

Para verificar que el script funciona correctamente:
1. En el editor de Apps Script, selecciona la función `probarScript` en el menú desplegable
2. Haz clic en ▶️ **Ejecutar**
3. Haz clic en **Ver registros** (icono de documento con líneas)
4. Verás el JSON con todos los datos organizados

## 🔧 Si necesitas actualizar el script

Si haces cambios en el script:
1. Guarda los cambios
2. Ve a **Implementar** → **Administrar implementaciones**
3. Haz clic en el ✏️ **lápiz** de la implementación activa
4. Cambia la **versión** a "Nueva versión"
5. Haz clic en **Implementar**

---

**Nota:** El sitio funcionará con los datos actuales si no configuras el Apps Script. Una vez configurado, siempre usará los datos en vivo de tu Google Sheet.
