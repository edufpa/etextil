"use server";

import { db } from "../db";

export async function registrarProduccionDiaria(data: {
  loteId: string;
  centroProductivoId: string;
  cantidadAprobada: number;
  cantidadFallada: number;
  observaciones?: string;
  responsableId: string;
}) {
  try {
    return await db.$transaction(async (tx) => {
      // 1. Fetch current Lote and corresponding OrdenServicio
      const lote = await tx.loteProduccion.findUnique({
        where: { id: data.loteId },
        include: { produccionDiaria: true },
      });

      if (!lote) throw new Error("Lote no encontrado");
      if (lote.estado === "FINALIZADO") throw new Error("Lote ya fue finalizado");

      // Calculate total production so far
      const totalSoFar = lote.produccionDiaria.reduce(
        (acc, prod) => acc + prod.cantidadProducida,
        0
      );

      const cantidadDiariaActual = data.cantidadAprobada + data.cantidadFallada;

      if (totalSoFar + cantidadDiariaActual > lote.cantidad) {
        throw new Error(
          `La cantidad reportada excede el tamaño del lote. Lote: ${lote.cantidad}, Reportado: ${
            totalSoFar + cantidadDiariaActual
          }`
        );
      }

      // 2. Insert Daily Production
      await tx.produccionDiaria.create({
        data: {
          loteId: data.loteId,
          centroProductivoId: data.centroProductivoId,
          cantidadAprobada: data.cantidadAprobada,
          cantidadFallada: data.cantidadFallada,
          cantidadProducida: cantidadDiariaActual,
          observaciones: data.observaciones,
          responsableId: data.responsableId,
        },
      });

      // 3. Update Lote state if finished
      const isFinished = totalSoFar + cantidadDiariaActual === lote.cantidad;
      
      await tx.loteProduccion.update({
        where: { id: lote.id },
        data: {
          estado: isFinished ? "FINALIZADO" : "EN_PROCESO",
        },
      });

      // 4. Update aggregated metrics on OrdenServicio
      await tx.ordenServicio.update({
        where: { id: lote.ordenServicioId },
        data: {
          cantidadAprobada: { increment: data.cantidadAprobada },
          cantidadFallada: { increment: data.cantidadFallada },
          cantidadProducida: { increment: cantidadDiariaActual },
          cantidadFacturable: { increment: data.cantidadAprobada }, // Assuming you only bill approved ones.
        },
      });

      return { success: true };
    });
  } catch (error: any) {
    console.error("Error validando producción diaria:", error);
    return { success: false, error: error.message };
  }
}
