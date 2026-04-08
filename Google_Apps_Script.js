/**
 * Google Apps Script para el 14° Concurso de Matemáticas
 * Adaptado para la estructura de ClasifiCados semifinal Emmy 2025
 * 
 * ESTRUCTURA:
 * - Pestaña "Códigos": Columna A (Código), Columna B (Colegio)
 * - Pestaña "Sheet1": 
 *   - Columnas A-D: Nivel 1 (Número, Nombre, Apellidos, Institución)
 *   - Columnas E-H: Nivel 2 (Número, Nombre, Apellidos, Institución)
 *   - Columnas I-L: Nivel 3 (Número, Nombre, Apellidos, Institución)
 *   - Columnas M-P: Nivel 4 (Número, Nombre, Apellidos, Institución)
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
  
  // Leer la pestaña de datos (Sheet1)
  const dataSheet = ss.getSheetByName('Sheet1');
  if (!dataSheet) {
    return ContentService
      .createTextOutput(JSON.stringify({error: 'No se encontró la pestaña Sheet1'}))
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
  
  // Leer datos de estudiantes
  const data = dataSheet.getDataRange().getValues();
  
  // Objeto para almacenar los colegios organizados
  const colegiosPorNombre = {};
  
  // Procesar cada nivel (4 bloques de 4 columnas cada uno)
  const niveles = [
    {nombre: 'Nivel 1', colNumero: 0, colNombre: 1, colApellidos: 2, colColegio: 3}, // A-D (índice 0-3)
    {nombre: 'Nivel 2', colNumero: 4, colNombre: 5, colApellidos: 6, colColegio: 7}, // E-H (índice 4-7)
    {nombre: 'Nivel 3', colNumero: 8, colNombre: 9, colApellidos: 10, colColegio: 11}, // I-L (índice 8-11)
    {nombre: 'Nivel 4', colNumero: 12, colNombre: 13, colApellidos: 14, colColegio: 15}  // M-P (índice 12-15)
  ];
  
  // Empezar desde la fila 2 (índice 1) para saltar encabezados
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    
    // Verificar si la fila está completamente vacía
    if (!row || row.every(cell => !cell)) continue;
    
    // Procesar cada nivel
    niveles.forEach(nivelConfig => {
      const numero = row[nivelConfig.colNumero];
      const nombre = row[nivelConfig.colNombre];
      const apellidos = row[nivelConfig.colApellidos];
      const colegio = row[nivelConfig.colColegio];
      
      // Validar que tengamos al menos nombre, apellidos y colegio
      if (!nombre || !apellidos || !colegio) return;
      
      // Convertir a string y limpiar espacios
      const nombreStr = String(nombre).trim();
      const apellidosStr = String(apellidos).trim();
      const colegioStr = String(colegio).trim();
      
      // Si después de limpiar están vacíos, saltar
      if (!nombreStr || !apellidosStr || !colegioStr) return;
      
      // Encontrar el nombre correcto del colegio
      const colegioNormalizado = encontrarNombreColegio(colegioStr);
      
      // Crear nombre completo
      const nombreCompleto = `${nombreStr} ${apellidosStr}`.trim();
      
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
      colegiosPorNombre[colegioNormalizado].niveles[nivelConfig.nombre].push(nombreCompleto);
    });
  }
  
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
