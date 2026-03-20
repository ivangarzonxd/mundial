import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { opcionesAuth, esSesionAdmin } from "@/lib/autenticacion";
import { FormularioLoginAdmin } from "@/app/admin/_componentes/formulario-login-admin";

export default async function LoginAdminPage() {
  const sesion = await getServerSession(opcionesAuth);
  const usuarioAdmin = process.env.ADMIN_USUARIO ?? "admin";

  if (esSesionAdmin(sesion?.user?.email ?? null, usuarioAdmin)) {
    redirect("/admin/partidos");
  }

  return (
    <main className="contenedor-ancho flex min-h-screen items-center justify-center py-10">
      <FormularioLoginAdmin />
    </main>
  );
}
