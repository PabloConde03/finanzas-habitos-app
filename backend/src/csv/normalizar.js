// Normalizador del CSV de movimientos del banco -> filas para la tabla transacciones
// Función pura: recibe texto y devuelve objetos. No toca la base de datos ni archivos.

// Reglas de categoría: la primera que encaje con el concepto gana
const REGLAS_CATEGORIA = [
  [/supermercado/i, 'supermercado'],
  [/farmacia/i, 'salud'],
  [/parking|estacion servicio/i, 'transporte'],
  [/cafeteria/i, 'restauracion'],
  [/telefonia|recibo/i, 'facturas'],
  [/compra internet/i, 'compras'],
  [/transferencia/i, 'transferencias'],
];

// Trocea una línea respetando comillas: 'a,"b, c",d' -> ['a', 'b, c', 'd']
export function partirLineaCsv(linea) {
  const campos = [];
  let actual = '';
  let entreComillas = false;

  for (let i = 0; i < linea.length; i++) {
    const c = linea[i];
    if (c === '"') {
      // "" dentro de comillas es una comilla literal
      if (entreComillas && linea[i + 1] === '"') { actual += '"'; i++; }
      else entreComillas = !entreComillas;
    } else if (c === ',' && !entreComillas) {
      campos.push(actual);
      actual = '';
    } else {
      actual += c;
    }
  }
  campos.push(actual);
  return campos.map((campo) => campo.trim());
}

// '27/11/2026' -> '2026-11-27'
export function fechaIso(texto) {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
  if (!partes) throw new Error(`fecha no válida: "${texto}"`);
  return `${partes[3]}-${partes[2]}-${partes[1]}`;
}

// '-89.9' -> -89.9   |   también acepta formato español '1.234,56'
export function importe(texto) {
  let limpio = texto.replace(/\s|EUR/gi, '');
  if (limpio.includes(',')) limpio = limpio.replace(/\./g, '').replace(',', '.');
  const numero = Number(limpio);
  if (!Number.isFinite(numero) || numero === 0) throw new Error(`importe no válido: "${texto}"`);
  return numero;
}

export function categoria(concepto) {
  const regla = REGLAS_CATEGORIA.find(([patron]) => patron.test(concepto));
  return regla ? regla[1] : 'general';
}

// Texto completo del CSV -> [{ tipo, cantidad, categoria, descripcion, fecha }]
export function normalizarCsv(texto) {
  const lineas = texto.replace(/^﻿/, '').split(/\r?\n/);

  // El banco pone datos de la cuenta antes de la tabla: buscamos la cabecera real.
  // Comparamos solo 'FECHA OPERACI' por si la Ó llega con otra codificación.
  const inicio = lineas.findIndex((l) => l.startsWith('FECHA OPERACI'));
  if (inicio === -1) throw new Error('no se encontró la cabecera "FECHA OPERACIÓN"');

  const cabecera = partirLineaCsv(lineas[inicio]);
  const columna = (nombre) => cabecera.findIndex((c) => c.startsWith(nombre));
  const iFecha = columna('FECHA OPERACI');
  const iConcepto = columna('CONCEPTO');
  const iImporte = columna('IMPORTE');

  return lineas
    .slice(inicio + 1)
    .filter((linea) => linea.trim() !== '')
    .map((linea, n) => {
      const campos = partirLineaCsv(linea);
      try {
        const valor = importe(campos[iImporte]);
        const concepto = campos[iConcepto];
        return {
          tipo: valor < 0 ? 'gasto' : 'ingreso', // el signo decide el tipo
          cantidad: Math.abs(valor),             // en la BD siempre positiva
          categoria: categoria(concepto),
          descripcion: concepto,
          fecha: fechaIso(campos[iFecha]),
        };
      } catch (err) {
        throw new Error(`fila ${n + 1} de movimientos: ${err.message}`);
      }
    });
}
