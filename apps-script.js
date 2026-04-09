/**
 * Google Apps Script para el 14° Concurso de Matemáticas
 * Adaptado para la estructura con pestañas separadas por nivel
 * 
 * NUEVA ESTRUCTURA:
 * - Pestaña "Códigos": Columna A (Código), Columna B (Colegio)
 * - Pestaña "Nivel 1": Columna A (Nivel), Columna B (No.), Columna C (Nombre completo), Columna D (Colegio)
 * - Pestaña "Nivel 2": Columna A (Nivel), Columna B (No.), Columna C (Nombre completo), Columna D (Colegio)
 * - Pestaña "Nivel 3": Columna A (Nivel), Columna B (No.), Columna C (Nombre completo), Columna D (Colegio)
 * - Pestaña "Nivel 4": Columna A (Nivel), Columna B (No.), Columna C (Nombre completo), Columna D (Colegio)
 */

function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Leer la pestaña de Códigos
  const codigosSheet = ss.getSheetByName('Códigos');
  if (!codigosSheet) {
    return ContentService
      .createTextOutput(JSON.stringify({error: 'No se encontró la pestaña Códigos'}))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  // Crear mapa de códigos: {nombreColegio: codigo}
  const codigosData = codigosSheet.getDataRange().getValues();
  const mapaCodigos = {};
  const mapaColegiosNormalizados = {}; // Para manejar variaciones en nombres
  
  // Empezar desde fila 2 (índice 1) para saltar encabezado
  for (let i = 1; i < codigosData.length; i++) {
    const codigo = codigosData[i][0]; // Columna A
    const nombreColegio = codigosData[i][1]; // Columna B
    
    if (codigo && nombreColegio) {
      const nombreTrim = String(nombreColegio).trim();
      const nombreNormalizado = nombreTrim.toLowerCase().replace(/\s+/g, ' ');
      
      mapaCodigos[nombreTrim] = String(codigo).trim();
      mapaColegiosNormalizados[nombreNormalizado] = nombreTrim;
    }
  }
  
  // Función auxiliar para encontrar el nombre correcto del colegio
  function encontrarNombreColegio(nombreInput) {
    const nombreTrim = String(nombreInput).trim();
    
    // Primero intentar búsqueda exacta
    if (mapaCodigos[nombreTrim]) {
      return nombreTrim;
    }
    
    // Intentar búsqueda normalizada (sin importar espacios extra o mayúsculas)
    const nombreNormalizado = nombreTrim.toLowerCase().replace(/\s+/g, ' ');
    if (mapaColegiosNormalizados[nombreNormalizado]) {
      return mapaColegiosNormalizados[nombreNormalizado];
    }
    
    // Si no se encuentra, devolver el nombre original
    return nombreTrim;
  }
  
  // Objeto para almacenar los colegios organizados
  const colegiosPorNombre = {};
  
  // Procesar cada pestaña de nivel
  const nombresPestanas = ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'];
  
  nombresPestanas.forEach(nombreNivel => {
    const nivelSheet = ss.getSheetByName(nombreNivel);
    
    if (!nivelSheet) {
      // Si no existe la pestaña, simplemente continuar con la siguiente
      return;
    }
    
    const data = nivelSheet.getDataRange().getValues();
    
    // Empezar desde la fila 2 (índice 1) para saltar encabezados
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      
      // Verificar si la fila está completamente vacía
      if (!row || row.every(cell => !cell)) continue;
      
      const nivel = row[0];      // Columna A (Nivel) - aunque ya sabemos el nivel por la pestaña
      const numero = row[1];     // Columna B (No.)
      const nombreCompleto = row[2]; // Columna C (Nombre completo)
      const colegio = row[3];    // Columna D (Colegio)
      
      // Validar que tengamos al menos nombre completo y colegio
      if (!nombreCompleto || !colegio) continue;
      
      // Convertir a string y limpiar espacios
      const nombreStr = String(nombreCompleto).trim();
      const colegioStr = String(colegio).trim();
      
      // Si después de limpiar están vacíos, saltar
      if (!nombreStr || !colegioStr) continue;
      
      // Encontrar el nombre correcto del colegio
      const colegioNormalizado = encontrarNombreColegio(colegioStr);
      
      // Si el colegio no existe en nuestro objeto, crearlo
      if (!colegiosPorNombre[colegioNormalizado]) {
        colegiosPorNombre[colegioNormalizado] = {
          nombre: colegioNormalizado,
          niveles: {
            "Nivel 1": [],
            "Nivel 2": [],
            "Nivel 3": [],
            "Nivel 4": []
          }
        };
      }
      
      // Agregar el participante al nivel correspondiente
      colegiosPorNombre[colegioNormalizado].niveles[nombreNivel].push(nombreStr);
    }
  });
  
  // Crear objeto final usando los códigos de la pestaña Códigos
  const colegiosConCodigo = {};
  
  Object.keys(colegiosPorNombre).forEach(nombreColegio => {
    const codigo = mapaCodigos[nombreColegio];
    
    if (codigo) {
      colegiosConCodigo[codigo] = colegiosPorNombre[nombreColegio];
    } else {
      // Si no se encuentra el código, usar el nombre como clave (fallback)
      colegiosConCodigo[nombreColegio] = colegiosPorNombre[nombreColegio];
    }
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
