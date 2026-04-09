# Instrucciones de Configuración - Concurso de Matemáticas

## 📋 Pasos para configurar el sistema

### 1. Configurar Google Apps Script

1. Abre tu hoja de Google Sheets: [ClasifiCados semifinal Emmy 2025](https://docs.google.com/spreadsheets/d/1jI3rWJYSh8XRs4lbPQ50u_ZhyClLg413J5X-E_Yr_Pw/edit)

2. Ve al menú **Extensiones** → **Apps Script**

3. Borra todo el código que aparece por defecto

4. Copia y pega el contenido del archivo `apps-script.js` que está en este proyecto

5. Guarda el proyecto (Ctrl+S o Cmd+S)

6. Haz clic en **Ejecutar** → Selecciona `doGet` para probar (opcional)
   - Te pedirá permisos la primera vez
   - Autoriza el acceso

7. Haz clic en **Implementar** → **Nueva implementación**
   - Tipo: Selecciona **Aplicación web**
   - Descripción: "API Concurso Matemáticas"
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona** (importante para que funcione públicamente)
   - Haz clic en **Implementar**

8. **IMPORTANTE**: Copia la URL que te da (algo como `https://script.google.com/macros/s/AKfycby.../exec`)

### 2. Configurar el archivo HTML

1. Abre el archivo `index.html`

2. Busca esta línea (está cerca del inicio del script):
   ```javascript
   const SHEETS_API_URL = 'TU_URL_DE_GOOGLE_SHEETS_AQUI';
   ```

3. Reemplaza `'TU_URL_DE_GOOGLE_SHEETS_AQUI'` con la URL que copiaste en el paso anterior:
   ```javascript
   const SHEETS_API_URL = 'https://script.google.com/macros/s/AKfycby.../exec';
   ```

4. Guarda el archivo

### 3. Verificar la estructura de Google Sheets

Asegúrate de que tu hoja de Google Sheets tenga exactamente esta estructura:

#### Pestaña "Códigos"
| A (Código) | B (Colegio) |
|------------|-------------|
| 01 | Columbus School |
| 02 | Canadiense |
| 03 | Campestre Horizontes |
| ... | ... |

#### Pestaña "Nivel 1"
| A (Nivel) | B (No.) | C (Nombre completo) | D (Colegio) |
|-----------|---------|---------------------|-------------|
| 1 | 1 | Julieta Buitrago López | Aspaen Almenares |
| 1 | 2 | Mariangel Aranzazu Rodríguez | Aspaen Almenares |
| ... | ... | ... | ... |

#### Pestaña "Nivel 2"
| A (Nivel) | B (No.) | C (Nombre completo) | D (Colegio) |
|-----------|---------|---------------------|-------------|
| 2 | 1 | Agustín Borda Azcárate | Columbus School |
| ... | ... | ... | ... |

#### Pestaña "Nivel 3"
Similar a Nivel 1 y 2

#### Pestaña "Nivel 4"
Similar a Nivel 1 y 2

### 4. Probar el sistema

1. Abre el archivo `index.html` en un navegador web

2. Espera a que carguen los datos (debería decir "Cargando datos..." brevemente)

3. Ingresa un código de colegio (por ejemplo: 01, 14, 21)

4. Haz clic en "Buscar"

5. Deberías ver la información organizada por niveles

### 5. Solución de problemas

#### Error: "Error al cargar los datos"
- Verifica que la URL en `index.html` sea correcta
- Asegúrate de que la implementación de Apps Script esté configurada como "Cualquier persona"
- Revisa la consola del navegador (F12) para ver el error específico

#### Error: "Código no encontrado"
- Verifica que el código exista en la pestaña "Códigos"
- Asegúrate de que los códigos tengan el formato correcto (01, 02, etc.)

#### No aparecen algunos colegios o estudiantes
- Revisa que los nombres de los colegios en las pestañas de niveles coincidan EXACTAMENTE con los nombres en la pestaña "Códigos"
- Verifica que no haya espacios extra o diferencias en mayúsculas/minúsculas

#### Para depurar los datos
1. Ve a Apps Script
2. Ejecuta la función `probarScript()`
3. Ve a **Vista** → **Registros** para ver el JSON generado

### 6. Actualizar datos

Cuando actualices la hoja de Google Sheets:
1. Los cambios se reflejarán automáticamente
2. NO necesitas volver a implementar el script
3. Solo refresca la página web (F5) para ver los nuevos datos

### 7. Notas importantes

✅ **Ventajas de la nueva estructura:**
- Más fácil de leer y editar
- Cada nivel en su propia pestaña
- Menos posibilidad de errores
- Actualización en tiempo real

⚠️ **Importante:**
- Los nombres de los colegios deben ser EXACTOS entre las pestañas
- Los nombres de las pestañas deben ser: "Nivel 1", "Nivel 2", "Nivel 3", "Nivel 4", "Códigos"
- No cambies la estructura de columnas

## 📝 Resumen

1. ✅ Copia el script de `apps-script.js` a Google Apps Script
2. ✅ Implementa como aplicación web y copia la URL
3. ✅ Pega la URL en `index.html`
4. ✅ Abre `index.html` en el navegador
5. ✅ ¡Listo para usar!
