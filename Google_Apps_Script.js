/**
 * Google Apps Script para el 14° Concurso de Matemáticas
 * Adaptado para la estructura de ClasifiCados semifinal Emmy 2025
 * 
 * ESTRUCTURA ESPERADA:
 * - Columnas A-D: Nivel 1 (Número, Nombre, Apellidos, Institución)
 * - Columnas E-H: Nivel 2 (Número, Nombre, Apellidos, Institución)
 * - Columnas I-L: Nivel 3 (Número, Nombre, Apellidos, Institución)
 * - Columnas M-P: Nivel 4 (Número, Nombre, Apellidos, Institución)
 */

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
  if (!sheet) {
    return ContentService
      .createTextOutput(JSON.stringify({error: 'No se encontró la hoja Sheet1'}))
      .setMimeType(ContentService.MimeType.JSON);
  }
  
  const data = sheet.getDataRange().getValues();
  
  // Objeto para almacenar los colegios organizados
  const colegios = {};
  
  // Procesar cada nivel (4 bloques de 4 columnas cada uno)
  const niveles = [
    {nombre: 'Nivel 1', colInicio: 1, colNombre: 1, colApellidos: 2, colColegio: 3}, // A-D (índice 0-3)
    {nombre: 'Nivel 2', colInicio: 5, colNombre: 5, colApellidos: 6, colColegio: 7}, // E-H (índice 4-7)
    {nombre: 'Nivel 3', colInicio: 9, colNombre: 9, colApellidos: 10, colColegio: 11}, // I-L (índice 8-11)
    {nombre: 'Nivel 4', colInicio: 13, colNombre: 13, colApellidos: 14, colColegio: 15}  // M-P (índice 12-15)
  ];
  
  // Empezar desde la fila 2 (índice 1) para saltar encabezados
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    
    // Procesar cada nivel
    niveles.forEach(nivelConfig => {
      const nombre = row[nivelConfig.colNombre];
      const apellidos = row[nivelConfig.colApellidos];
      const colegio = row[nivelConfig.colColegio];
      
      // Validar que tengamos datos
      if (!nombre || !apellidos || !colegio) return;
      
      // Crear nombre completo
      const nombreCompleto = `${nombre} ${apellidos}`.trim();
      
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
      if (colegios[colegio].niveles[nivelConfig.nombre]) {
        colegios[colegio].niveles[nivelConfig.nombre].push(nombreCompleto);
      }
    });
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
