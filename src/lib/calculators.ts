// Lógica crítica de negocio para partición en lotes de 250 (eTextil)

export function generateLotes(
  cantidadTotal: number,
  usaLotes: boolean,
  loteFijo250: boolean
): number[] {
  if (!usaLotes) {
    return [cantidadTotal];
  }

  const LOT_SIZE = 250;

  if (loteFijo250) {
    const lotes = [];
    let restante = cantidadTotal;

    while (restante > 0) {
      if (restante >= LOT_SIZE) {
        lotes.push(LOT_SIZE);
        restante -= LOT_SIZE;
      } else {
        lotes.push(restante);
        restante = 0;
      }
    }
    return lotes;
  }

  // Si usa lotes pero no es fijo de 250 (Ej: lo define manualmente el usuario), 
  // Por defecto retorna 1 lote completo como placeholder o podríamos lanzar error/pedir array.
  // Pero según la regla, el sistema particionará automáticamente cuando es 250.
  return [cantidadTotal];
}

export function calculateBilling(
  cantidadFacturable: number,
  precioVenta: number,
  costoTotalLotes: number
) {
  const totalCobrar = cantidadFacturable * precioVenta;
  const margen = totalCobrar - costoTotalLotes;

  return {
    totalCobrar,
    margen,
  };
}
