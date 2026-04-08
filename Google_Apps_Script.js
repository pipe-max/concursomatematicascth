/**
 * Google Apps Script para el 14° Concurso de Matemáticas
 * 
 * INSTRUCCIONES:
 * 1. En tu Google Sheet, ve a: Extensiones > Apps Script
 * 2. Borra todo el código que aparece
 * 3. Copia y pega TODO este código
 * 4. Haz clic en "Guardar proyecto" (icono de diskette)
 * 5. Haz clic en "Implementar" > "Nueva implementación"
 * 6. En "Tipo", selecciona "Aplicación web"
 * 7. En "Ejecutar como": selecciona tu cuenta
 * 8. En "Quién tiene acceso": selecciona "Cualquier usuario"
 * 9. Haz clic en "Implementar"
 * 10. Copia la URL que te da (la URL de la aplicación web)
 * 11. Esa URL es la que vas a usar en el archivo index.html
 */

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  // Objeto para almacenar los colegios organizados
  const colegios = {};
  
  // Recorrer las filas (empezar desde la fila 2 para saltar encabezados)
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    
    // Extraer datos de las columnas
    const nivel = row[0]; // Columna A: Nivel (1, 2, 3, 4)
    const nombre = row[1]; // Columna B: Nombre
    const apellidos = row[2]; // Columna C: Apellidos
    const colegio = row[3]; // Columna D: Institución educativa
    
    // Validar que tengamos datos
    if (!nivel || !nombre || !apellidos || !colegio) continue;
    
    // Crear nombre completo
    const nombreCompleto = `${nombre} ${apellidos}`.trim();
    
    // Normalizar nivel
    const nivelTexto = `Nivel ${nivel}`;
    
    // Si el colegio no existe en nuestro objeto, crearlo
    if (!colegios[colegio]) {
      colegios[colegio] = {
        nombre: colegio,
        niveles: {
          "Nivel 1": [],
          "Nivel 2": [],
          "Nivel 3": [],
          "Nivel 4": []
        }
      };
    }
    
    // Agregar el participante al nivel correspondiente
    if (colegios[colegio].niveles[nivelTexto]) {
      colegios[colegio].niveles[nivelTexto].push(nombreCompleto);
    }
  }
  
  // Crear códigos para los colegios (01, 02, 03, etc.)
  const colegiosConCodigo = {};
  let codigo = 1;
  
  // Ordenar colegios alfabéticamente
  const nombresColegios = Object.keys(colegios).sort();
  
  nombresColegios.forEach(nombreColegio => {
    const codigoFormateado = String(codigo).padStart(2, '0');
    colegiosConCodigo[codigoFormateado] = colegios[nombreColegio];
    codigo++;
  });
  
  // Devolver JSON
  return ContentService
    .createTextOutput(JSON.stringify(colegiosConCodigo))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Función para probar el script (opcional)
 * Puedes ejecutar esta función desde el editor para ver cómo quedan los datos
 */
function probarScript() {
  const result = doGet();
  const data = JSON.parse(result.getContent());
  Logger.log(JSON.stringify(data, null, 2));
}
