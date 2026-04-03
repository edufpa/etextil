"use server";

import { db } from "../db";
import { generateLotes } from "../calculators";

export async function createOrdenTrabajo(data: {
  codigo: string;
  cliente: string;
  cantidadTotal: number;
  serviciosSeleccionados: {
    servicioId: string;
    centroProductivoId: string;
    secuencia: number;
    precioVenta: number;
    costoUnitario: number;
  }[];
}) {
  try {
    return await db.$transaction(async (tx) => {
      // 1. Create the main Work Order
      const orden = await tx.ordenTrabajo.create({
        data: {
          codigo: data.codigo,
          cliente: data.cliente,
          estado: "PENDIENTE",
        },
      });

      // 2. Iterate through selected services to attach to Order & generate batches
      for (const svc of data.serviciosSeleccionados) {
        // Fetch Service Config
        const configServicio = await tx.servicio.findUnique({
          where: { id: svc.servicioId },
        });

        if (!configServicio) throw new Error("Servicio no encontrado");

        // Attach service to order
        const ordenServicio = await tx.ordenServicio.create({
          data: {
            ordenId: orden.id,
            servicioId: svc.servicioId,
            secuencia: svc.secuencia,
            cantidadRequerida: data.cantidadTotal,
            precioVenta: svc.precioVenta,
            costoUnitario: svc.costoUnitario,
          },
        });

        // 3. Generate Lotes based on business rules
        const batches = generateLotes(
          data.cantidadTotal,
          configServicio.usaLotes,
          configServicio.loteFijo250
        );

        let index = 1;
        for (const qt of batches) {
          const loteCodigo = `LOTE-${orden.codigo}-${configServicio.nombre.substring(0,3).toUpperCase()}-${index}`;
          
          await tx.loteProduccion.create({
            data: {
              codigo: loteCodigo,
              ordenServicioId: ordenServicio.id,
              centroProductivoId: svc.centroProductivoId,
              cantidad: qt,
              estado: "PENDIENTE",
            },
          });
          index++;
        }
      }

      return { success: true, orden };
    });
  } catch (error: any) {
    console.error("Error creating order:", error);
    return { success: false, error: error.message };
  }
}
