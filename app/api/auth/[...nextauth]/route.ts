import NextAuth from "next-auth";

import { opcionesAuth } from "@/lib/autenticacion";

const handler = NextAuth(opcionesAuth);

export { handler as GET, handler as POST };
