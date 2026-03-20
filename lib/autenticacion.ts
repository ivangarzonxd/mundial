import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { respuestaError } from "@/lib/http";

function obtenerCredencialesAdmin() {
  return {
    usuario: process.env.ADMIN_USUARIO ?? "admin",
    password: process.env.ADMIN_PASSWORD ?? "admin123",
  };
}

export const opcionesAuth: NextAuthOptions = {
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET ?? "desarrollo-mundial-2026",
  pages: {
    signIn: "/admin/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credenciales",
      credentials: {
        usuario: { label: "Usuario", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const admin = obtenerCredencialesAdmin();

        if (!credentials?.usuario || !credentials?.password) {
          return null;
        }

        if (credentials.usuario === admin.usuario && credentials.password === admin.password) {
          return {
            id: "admin",
            name: "Administrador",
            email: admin.usuario,
          };
        }

        return null;
      },
    }),
  ],
};

export async function exigirAdmin() {
  const admin = obtenerCredencialesAdmin();
  const sesion = await getServerSession(opcionesAuth);

  if (!esSesionAdmin(sesion?.user?.email ?? null, admin.usuario)) {
    if (!sesion?.user) {
      return respuestaError("No autenticado", 401);
    }
    return respuestaError("No autorizado", 403);
  }

  return null;
}

export function esSesionAdmin(emailSesion: string | null, usuarioAdmin: string) {
  return !!emailSesion && emailSesion === usuarioAdmin;
}
