-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Partido" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "equipoLocalId" INTEGER,
    "equipoVisitanteId" INTEGER,
    "numeroOficial" INTEGER,
    "estado" TEXT NOT NULL DEFAULT 'PENDIENTE',
    "golesLocal" INTEGER NOT NULL DEFAULT 0,
    "golesVisitante" INTEGER NOT NULL DEFAULT 0,
    "fecha" DATETIME NOT NULL,
    "estadio" TEXT NOT NULL,
    "ciudad" TEXT NOT NULL,
    "grupoId" INTEGER,
    CONSTRAINT "Partido_equipoLocalId_fkey" FOREIGN KEY ("equipoLocalId") REFERENCES "Equipo" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Partido_equipoVisitanteId_fkey" FOREIGN KEY ("equipoVisitanteId") REFERENCES "Equipo" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Partido_grupoId_fkey" FOREIGN KEY ("grupoId") REFERENCES "Grupo" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Partido" ("ciudad", "equipoLocalId", "equipoVisitanteId", "estadio", "fecha", "grupoId", "id") SELECT "ciudad", "equipoLocalId", "equipoVisitanteId", "estadio", "fecha", "grupoId", "id" FROM "Partido";
DROP TABLE "Partido";
ALTER TABLE "new_Partido" RENAME TO "Partido";
CREATE UNIQUE INDEX "Partido_numeroOficial_key" ON "Partido"("numeroOficial");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
