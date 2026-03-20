import { TarjetaTipo } from "@prisma/client";
import { z } from "zod";

const estadosPartido = ["PENDIENTE", "EN_JUEGO", "FINALIZADO"] as const;

export const esquemaIdNumerico = z.coerce.number().int().positive();

export const esquemaActualizarResultado = z.object({
  golesLocal: z.number().int().min(0),
  golesVisitante: z.number().int().min(0),
  estado: z.enum(estadosPartido),
});

export const esquemaEventoGol = z.object({
  partidoId: z.number().int().positive(),
  jugadorId: z.number().int().positive(),
  minuto: z.number().int().min(1).max(130),
  cantidad: z.number().int().min(1).max(20).default(1),
});

export const esquemaEventoTarjeta = z.object({
  partidoId: z.number().int().positive(),
  jugadorId: z.number().int().positive(),
  minuto: z.number().int().min(1).max(130),
  tipo: z.nativeEnum(TarjetaTipo),
  cantidad: z.number().int().min(1).max(20).default(1),
});

export const esquemaActualizarEquiposPartido = z
  .object({
    equipoLocalId: z.number().int().positive().optional(),
    equipoVisitanteId: z.number().int().positive().optional(),
  })
  .refine(
    (data) => data.equipoLocalId !== undefined || data.equipoVisitanteId !== undefined,
    "Debes enviar al menos un equipo para actualizar"
  );
