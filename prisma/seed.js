/* eslint-disable @typescript-eslint/no-require-imports */
/* eslint-disable @typescript-eslint/no-unused-vars */
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const GRUPOS_REALES_2026 = [
  { nombre: "Grupo A", equipos: ["México", "Sudáfrica", "Corea del Sur", "Por definir (Playoff D)"] },
  { nombre: "Grupo B", equipos: ["Canadá", "Por definir (Playoff A)", "Qatar", "Suiza"] },
  { nombre: "Grupo C", equipos: ["Brasil", "Marruecos", "Haití", "Escocia"] },
  { nombre: "Grupo D", equipos: ["Estados Unidos", "Paraguay", "Australia", "Por definir (Playoff C)"] },
  { nombre: "Grupo E", equipos: ["Alemania", "Curazao", "Costa de Marfil", "Ecuador"] },
  { nombre: "Grupo F", equipos: ["Países Bajos", "Japón", "Por definir (Playoff B)", "Túnez"] },
  { nombre: "Grupo G", equipos: ["Bélgica", "Egipto", "Irán", "Nueva Zelanda"] },
  { nombre: "Grupo H", equipos: ["España", "Cabo Verde", "Arabia Saudí", "Uruguay"] },
  { nombre: "Grupo I", equipos: ["Francia", "Senegal", "Por definir (Playoff 2)", "Noruega"] },
  { nombre: "Grupo J", equipos: ["Argentina", "Argelia", "Austria", "Jordania"] },
  { nombre: "Grupo K", equipos: ["Portugal", "Por definir (Playoff 1)", "Uzbekistán", "Colombia"] },
  { nombre: "Grupo L", equipos: ["Inglaterra", "Croacia", "Ghana", "Panamá"] },
];

/*
  BLOQUE 1: 48 equipos reales del Mundial 2026
  Campos requeridos por item:
  - nombre
  - codigoFifa
  - banderaUrl
  - rankingFifa
  - grupoNombre

  Ejemplo de estructura:
  {
    nombre: "España",
    codigoFifa: "ESP",
    banderaUrl: "https://flagcdn.com/w320/es.png",
    rankingFifa: 3,
    grupoNombre: "Grupo A"
  }
*/
const EQUIPOS_REALES_2026 = [
  {
    nombre: "México",
    codigoFifa: "MEX",
    banderaUrl: "https://flagcdn.com/mx.svg",
    rankingFifa: null,
    grupoNombre: "Grupo A",
  },
  {
    nombre: "Sudáfrica",
    codigoFifa: "RSA",
    banderaUrl: "https://flagcdn.com/za.svg",
    rankingFifa: null,
    grupoNombre: "Grupo A",
  },
  {
    nombre: "Corea del Sur",
    codigoFifa: "KOR",
    banderaUrl: "https://flagcdn.com/kr.svg",
    rankingFifa: null,
    grupoNombre: "Grupo A",
  },
  {
    nombre: "Por definir",
    codigoFifa: "PDEF_D",
    banderaUrl: "",
    rankingFifa: null,
    grupoNombre: "Grupo A",
  },
  {
    nombre: "Canadá",
    codigoFifa: "CAN",
    banderaUrl: "https://flagcdn.com/ca.svg",
    rankingFifa: null,
    grupoNombre: "Grupo B",
  },
  {
    nombre: "Por definir",
    codigoFifa: "PDEF_A",
    banderaUrl: "",
    rankingFifa: null,
    grupoNombre: "Grupo B",
  },
  {
    nombre: "Catar",
    codigoFifa: "QAT",
    banderaUrl: "https://flagcdn.com/qa.svg",
    rankingFifa: null,
    grupoNombre: "Grupo B",
  },
  {
    nombre: "Suiza",
    codigoFifa: "SUI",
    banderaUrl: "https://flagcdn.com/ch.svg",
    rankingFifa: null,
    grupoNombre: "Grupo B",
  },
  {
    nombre: "Brasil",
    codigoFifa: "BRA",
    banderaUrl: "https://flagcdn.com/br.svg",
    rankingFifa: null,
    grupoNombre: "Grupo C",
  },
  {
    nombre: "Marruecos",
    codigoFifa: "MAR",
    banderaUrl: "https://flagcdn.com/ma.svg",
    rankingFifa: null,
    grupoNombre: "Grupo C",
  },
  {
    nombre: "Haití",
    codigoFifa: "HAI",
    banderaUrl: "https://flagcdn.com/ht.svg",
    rankingFifa: null,
    grupoNombre: "Grupo C",
  },
  {
    nombre: "Escocia",
    codigoFifa: "SCO",
    banderaUrl: "https://flagcdn.com/gb-sct.svg",
    rankingFifa: null,
    grupoNombre: "Grupo C",
  },
  {
    nombre: "Estados Unidos",
    codigoFifa: "USA",
    banderaUrl: "https://flagcdn.com/us.svg",
    rankingFifa: null,
    grupoNombre: "Grupo D",
  },
  {
    nombre: "Paraguay",
    codigoFifa: "PAR",
    banderaUrl: "https://flagcdn.com/py.svg",
    rankingFifa: null,
    grupoNombre: "Grupo D",
  },
  {
    nombre: "Australia",
    codigoFifa: "AUS",
    banderaUrl: "https://flagcdn.com/au.svg",
    rankingFifa: null,
    grupoNombre: "Grupo D",
  },
  {
    nombre: "Por definir",
    codigoFifa: "PDEF_C",
    banderaUrl: "",
    rankingFifa: null,
    grupoNombre: "Grupo D",
  },
  {
    nombre: "Alemania",
    codigoFifa: "GER",
    banderaUrl: "https://flagcdn.com/de.svg",
    rankingFifa: null,
    grupoNombre: "Grupo E",
  },
  {
    nombre: "Curazao",
    codigoFifa: "CUW",
    banderaUrl: "https://flagcdn.com/cw.svg",
    rankingFifa: null,
    grupoNombre: "Grupo E",
  },
  {
    nombre: "Costa de Marfil",
    codigoFifa: "CIV",
    banderaUrl: "https://flagcdn.com/ci.svg",
    rankingFifa: null,
    grupoNombre: "Grupo E",
  },
  {
    nombre: "Ecuador",
    codigoFifa: "ECU",
    banderaUrl: "https://flagcdn.com/ec.svg",
    rankingFifa: null,
    grupoNombre: "Grupo E",
  },
  {
    nombre: "Países Bajos",
    codigoFifa: "NED",
    banderaUrl: "https://flagcdn.com/nl.svg",
    rankingFifa: null,
    grupoNombre: "Grupo F",
  },
  {
    nombre: "Japón",
    codigoFifa: "JPN",
    banderaUrl: "https://flagcdn.com/jp.svg",
    rankingFifa: null,
    grupoNombre: "Grupo F",
  },
  {
    nombre: "Por definir",
    codigoFifa: "PDEF_B",
    banderaUrl: "",
    rankingFifa: null,
    grupoNombre: "Grupo F",
  },
  {
    nombre: "Túnez",
    codigoFifa: "TUN",
    banderaUrl: "https://flagcdn.com/tn.svg",
    rankingFifa: null,
    grupoNombre: "Grupo F",
  },
  {
    nombre: "Bélgica",
    codigoFifa: "BEL",
    banderaUrl: "https://flagcdn.com/be.svg",
    rankingFifa: null,
    grupoNombre: "Grupo G",
  },
  {
    nombre: "Egipto",
    codigoFifa: "EGY",
    banderaUrl: "https://flagcdn.com/eg.svg",
    rankingFifa: null,
    grupoNombre: "Grupo G",
  },
  {
    nombre: "Irán",
    codigoFifa: "IRN",
    banderaUrl: "https://flagcdn.com/ir.svg",
    rankingFifa: null,
    grupoNombre: "Grupo G",
  },
  {
    nombre: "Nueva Zelanda",
    codigoFifa: "NZL",
    banderaUrl: "https://flagcdn.com/nz.svg",
    rankingFifa: null,
    grupoNombre: "Grupo G",
  },
  {
    nombre: "España",
    codigoFifa: "ESP",
    banderaUrl: "https://flagcdn.com/es.svg",
    rankingFifa: null,
    grupoNombre: "Grupo H",
  },
  {
    nombre: "Cabo Verde",
    codigoFifa: "CPV",
    banderaUrl: "https://flagcdn.com/cv.svg",
    rankingFifa: null,
    grupoNombre: "Grupo H",
  },
  {
    nombre: "Arabia Saudí",
    codigoFifa: "KSA",
    banderaUrl: "https://flagcdn.com/sa.svg",
    rankingFifa: null,
    grupoNombre: "Grupo H",
  },
  {
    nombre: "Uruguay",
    codigoFifa: "URU",
    banderaUrl: "https://flagcdn.com/uy.svg",
    rankingFifa: null,
    grupoNombre: "Grupo H",
  },
  {
    nombre: "Francia",
    codigoFifa: "FRA",
    banderaUrl: "https://flagcdn.com/fr.svg",
    rankingFifa: null,
    grupoNombre: "Grupo I",
  },
  {
    nombre: "Senegal",
    codigoFifa: "SEN",
    banderaUrl: "https://flagcdn.com/sn.svg",
    rankingFifa: null,
    grupoNombre: "Grupo I",
  },
  {
    nombre: "Por definir",
    codigoFifa: "PDEF_2",
    banderaUrl: "",
    rankingFifa: null,
    grupoNombre: "Grupo I",
  },
  {
    nombre: "Noruega",
    codigoFifa: "NOR",
    banderaUrl: "https://flagcdn.com/no.svg",
    rankingFifa: null,
    grupoNombre: "Grupo I",
  },
  {
    nombre: "Argentina",
    codigoFifa: "ARG",
    banderaUrl: "https://flagcdn.com/ar.svg",
    rankingFifa: null,
    grupoNombre: "Grupo J",
  },
  {
    nombre: "Argelia",
    codigoFifa: "ALG",
    banderaUrl: "https://flagcdn.com/dz.svg",
    rankingFifa: null,
    grupoNombre: "Grupo J",
  },
  {
    nombre: "Austria",
    codigoFifa: "AUT",
    banderaUrl: "https://flagcdn.com/at.svg",
    rankingFifa: null,
    grupoNombre: "Grupo J",
  },
  {
    nombre: "Jordania",
    codigoFifa: "JOR",
    banderaUrl: "https://flagcdn.com/jo.svg",
    rankingFifa: null,
    grupoNombre: "Grupo J",
  },
  {
    nombre: "Portugal",
    codigoFifa: "POR",
    banderaUrl: "https://flagcdn.com/pt.svg",
    rankingFifa: null,
    grupoNombre: "Grupo K",
  },
  {
    nombre: "Por definir",
    codigoFifa: "PDEF_1",
    banderaUrl: "",
    rankingFifa: null,
    grupoNombre: "Grupo K",
  },
  {
    nombre: "Uzbekistán",
    codigoFifa: "UZB",
    banderaUrl: "https://flagcdn.com/uz.svg",
    rankingFifa: null,
    grupoNombre: "Grupo K",
  },
  {
    nombre: "Colombia",
    codigoFifa: "COL",
    banderaUrl: "https://flagcdn.com/co.svg",
    rankingFifa: null,
    grupoNombre: "Grupo K",
  },
  {
    nombre: "Inglaterra",
    codigoFifa: "ENG",
    banderaUrl: "https://flagcdn.com/gb-eng.svg",
    rankingFifa: null,
    grupoNombre: "Grupo L",
  },
  {
    nombre: "Croacia",
    codigoFifa: "CRO",
    banderaUrl: "https://flagcdn.com/hr.svg",
    rankingFifa: null,
    grupoNombre: "Grupo L",
  },
  {
    nombre: "Ghana",
    codigoFifa: "GHA",
    banderaUrl: "https://flagcdn.com/gh.svg",
    rankingFifa: null,
    grupoNombre: "Grupo L",
  },
  {
    nombre: "Panamá",
    codigoFifa: "PAN",
    banderaUrl: "https://flagcdn.com/pa.svg",
    rankingFifa: null,
    grupoNombre: "Grupo L",
  },
];

/*
  BLOQUE 2: 5 jugadores reales por selección
  Campos requeridos por item:
  - equipoCodigoFifa
  - nombre
  - posicion
  - dorsal
  - edad

  Ejemplo de estructura:
  {
    equipoCodigoFifa: "ESP",
    nombre: "Nombre Jugador",
    posicion: "Delantero",
    dorsal: 9,
    edad: 24
  }
*/
const JUGADORES_REALES_2026 = [
    
  // Alemania (GER)
  { equipoCodigoFifa: "GER", nombre: "Manuel Neuer", posicion: "Portero", dorsal: 1, edad: 40 },
  { equipoCodigoFifa: "GER", nombre: "Joshua Kimmich", posicion: "Mediocampista", dorsal: 6, edad: 31 },
  { equipoCodigoFifa: "GER", nombre: "Jamal Musiala", posicion: "Mediocampista", dorsal: 10, edad: 23 },
  { equipoCodigoFifa: "GER", nombre: "Antonio Rüdiger", posicion: "Defensa", dorsal: 2, edad: 33 },
  { equipoCodigoFifa: "GER", nombre: "Kai Havertz", posicion: "Delantero", dorsal: 7, edad: 26 },

  // Arabia Saudí (KSA)
  { equipoCodigoFifa: "KSA", nombre: "Salem Al-Dawsari", posicion: "Mediocampista", dorsal: 10, edad: 34 },
  { equipoCodigoFifa: "KSA", nombre: "Saleh Al-Shehri", posicion: "Delantero", dorsal: 11, edad: 32 },
  { equipoCodigoFifa: "KSA", nombre: "Mohammed Al-Owais", posicion: "Portero", dorsal: 21, edad: 34 },
  { equipoCodigoFifa: "KSA", nombre: "Ali Al-Bulaihi", posicion: "Defensa", dorsal: 5, edad: 36 },
  { equipoCodigoFifa: "KSA", nombre: "Abdulelah Al-Malki", posicion: "Mediocampista", dorsal: 8, edad: 32 },

  // Argelia (ALG)
  { equipoCodigoFifa: "ALG", nombre: "Riyad Mahrez", posicion: "Delantero", dorsal: 7, edad: 35 },
  { equipoCodigoFifa: "ALG", nombre: "Ismaël Bennacer", posicion: "Mediocampista", dorsal: 22, edad: 28 },
  { equipoCodigoFifa: "ALG", nombre: "Ramy Bensebaini", posicion: "Defensa", dorsal: 3, edad: 31 },
  { equipoCodigoFifa: "ALG", nombre: "Saïd Benrahma", posicion: "Delantero", dorsal: 10, edad: 30 },
  { equipoCodigoFifa: "ALG", nombre: "Aïssa Mandi", posicion: "Defensa", dorsal: 2, edad: 34 },

  // Argentina (ARG)
  { equipoCodigoFifa: "ARG", nombre: "Lionel Messi", posicion: "Delantero", dorsal: 10, edad: 38 },
  { equipoCodigoFifa: "ARG", nombre: "Julián Álvarez", posicion: "Delantero", dorsal: 9, edad: 26 },
  { equipoCodigoFifa: "ARG", nombre: "Emiliano Martínez", posicion: "Portero", dorsal: 23, edad: 33 },
  { equipoCodigoFifa: "ARG", nombre: "Rodrigo De Paul", posicion: "Mediocampista", dorsal: 7, edad: 32 },
  { equipoCodigoFifa: "ARG", nombre: "Cristian Romero", posicion: "Defensa", dorsal: 13, edad: 28 },

  // Australia (AUS)
  { equipoCodigoFifa: "AUS", nombre: "Mathew Ryan", posicion: "Portero", dorsal: 1, edad: 34 },
  { equipoCodigoFifa: "AUS", nombre: "Harry Souttar", posicion: "Defensa", dorsal: 19, edad: 27 },
  { equipoCodigoFifa: "AUS", nombre: "Ajdin Hrustic", posicion: "Mediocampista", dorsal: 10, edad: 29 },
  { equipoCodigoFifa: "AUS", nombre: "Jackson Irvine", posicion: "Mediocampista", dorsal: 22, edad: 33 },
  { equipoCodigoFifa: "AUS", nombre: "Jamie Maclaren", posicion: "Delantero", dorsal: 9, edad: 32 },

  // Austria (AUT)
  { equipoCodigoFifa: "AUT", nombre: "David Alaba", posicion: "Defensa", dorsal: 8, edad: 33 },
  { equipoCodigoFifa: "AUT", nombre: "Marcel Sabitzer", posicion: "Mediocampista", dorsal: 9, edad: 32 },
  { equipoCodigoFifa: "AUT", nombre: "Konrad Laimer", posicion: "Mediocampista", dorsal: 27, edad: 29 },
  { equipoCodigoFifa: "AUT", nombre: "Marko Arnautović", posicion: "Delantero", dorsal: 7, edad: 37 },
  { equipoCodigoFifa: "AUT", nombre: "Philipp Lienhart", posicion: "Defensa", dorsal: 4, edad: 30 },

  // Bélgica (BEL)
  { equipoCodigoFifa: "BEL", nombre: "Kevin De Bruyne", posicion: "Mediocampista", dorsal: 7, edad: 34 },
  { equipoCodigoFifa: "BEL", nombre: "Romelu Lukaku", posicion: "Delantero", dorsal: 9, edad: 33 },
  { equipoCodigoFifa: "BEL", nombre: "Thibaut Courtois", posicion: "Portero", dorsal: 1, edad: 33 },
  { equipoCodigoFifa: "BEL", nombre: "Youri Tielemans", posicion: "Mediocampista", dorsal: 8, edad: 29 },
  { equipoCodigoFifa: "BEL", nombre: "Jan Vertonghen", posicion: "Defensa", dorsal: 5, edad: 38 },

  // Brasil (BRA)
  { equipoCodigoFifa: "BRA", nombre: "Vinícius Júnior", posicion: "Delantero", dorsal: 7, edad: 25 },
  { equipoCodigoFifa: "BRA", nombre: "Rodrygo Goes", posicion: "Delantero", dorsal: 10, edad: 25 },
  { equipoCodigoFifa: "BRA", nombre: "Alisson Becker", posicion: "Portero", dorsal: 1, edad: 33 },
  { equipoCodigoFifa: "BRA", nombre: "Marquinhos", posicion: "Defensa", dorsal: 4, edad: 31 },
  { equipoCodigoFifa: "BRA", nombre: "Bruno Guimarães", posicion: "Mediocampista", dorsal: 17, edad: 28 },

  // Cabo Verde (CPV)
  { equipoCodigoFifa: "CPV", nombre: "Ryan Mendes", posicion: "Delantero", dorsal: 10, edad: 36 },
  { equipoCodigoFifa: "CPV", nombre: "Vozinha", posicion: "Portero", dorsal: 1, edad: 40 },
  { equipoCodigoFifa: "CPV", nombre: "Stopira", posicion: "Defensa", dorsal: 5, edad: 37 },
  { equipoCodigoFifa: "CPV", nombre: "Jamiro Monteiro", posicion: "Mediocampista", dorsal: 8, edad: 32 },
  { equipoCodigoFifa: "CPV", nombre: "Garry Rodrigues", posicion: "Delantero", dorsal: 11, edad: 35 },

  // Canadá (CAN)
  { equipoCodigoFifa: "CAN", nombre: "Alphonso Davies", posicion: "Defensa", dorsal: 19, edad: 25 },
  { equipoCodigoFifa: "CAN", nombre: "Jonathan David", posicion: "Delantero", dorsal: 20, edad: 26 },
  { equipoCodigoFifa: "CAN", nombre: "Stephen Eustáquio", posicion: "Mediocampista", dorsal: 7, edad: 29 },
  { equipoCodigoFifa: "CAN", nombre: "Cyle Larin", posicion: "Delantero", dorsal: 17, edad: 31 },
  { equipoCodigoFifa: "CAN", nombre: "Milan Borjan", posicion: "Portero", dorsal: 18, edad: 38 },

  // Catar (QAT)
  { equipoCodigoFifa: "QAT", nombre: "Almoez Ali", posicion: "Delantero", dorsal: 19, edad: 29 },
  { equipoCodigoFifa: "QAT", nombre: "Akram Afif", posicion: "Delantero", dorsal: 11, edad: 29 },
  { equipoCodigoFifa: "QAT", nombre: "Saad Al-Sheeb", posicion: "Portero", dorsal: 1, edad: 36 },
  { equipoCodigoFifa: "QAT", nombre: "Boualem Khoukhi", posicion: "Defensa", dorsal: 16, edad: 35 },
  { equipoCodigoFifa: "QAT", nombre: "Karim Boudiaf", posicion: "Mediocampista", dorsal: 12, edad: 35 },

  // Colombia (COL)
  { equipoCodigoFifa: "COL", nombre: "Luis Díaz", posicion: "Delantero", dorsal: 7, edad: 29 },
  { equipoCodigoFifa: "COL", nombre: "James Rodríguez", posicion: "Mediocampista", dorsal: 10, edad: 34 },
  { equipoCodigoFifa: "COL", nombre: "David Ospina", posicion: "Portero", dorsal: 1, edad: 37 },
  { equipoCodigoFifa: "COL", nombre: "Yerry Mina", posicion: "Defensa", dorsal: 13, edad: 31 },
  { equipoCodigoFifa: "COL", nombre: "Mateus Uribe", posicion: "Mediocampista", dorsal: 15, edad: 35 },

  // Corea del Sur (KOR)
  { equipoCodigoFifa: "KOR", nombre: "Son Heung-min", posicion: "Delantero", dorsal: 7, edad: 33 },
  { equipoCodigoFifa: "KOR", nombre: "Kim Min-jae", posicion: "Defensa", dorsal: 4, edad: 29 },
  { equipoCodigoFifa: "KOR", nombre: "Lee Kang-in", posicion: "Mediocampista", dorsal: 18, edad: 25 },
  { equipoCodigoFifa: "KOR", nombre: "Hwang Hee-chan", posicion: "Delantero", dorsal: 11, edad: 30 },
  { equipoCodigoFifa: "KOR", nombre: "Jo Hyeon-woo", posicion: "Portero", dorsal: 21, edad: 34 },

  // Costa de Marfil (CIV)
  { equipoCodigoFifa: "CIV", nombre: "Sébastien Haller", posicion: "Delantero", dorsal: 22, edad: 31 },
  { equipoCodigoFifa: "CIV", nombre: "Franck Kessié", posicion: "Mediocampista", dorsal: 8, edad: 29 },
  { equipoCodigoFifa: "CIV", nombre: "Serge Aurier", posicion: "Defensa", dorsal: 17, edad: 33 },
  { equipoCodigoFifa: "CIV", nombre: "Simon Adingra", posicion: "Delantero", dorsal: 11, edad: 24 },
  { equipoCodigoFifa: "CIV", nombre: "Yahia Fofana", posicion: "Portero", dorsal: 1, edad: 25 },

  // Croacia (CRO)
  { equipoCodigoFifa: "CRO", nombre: "Luka Modrić", posicion: "Mediocampista", dorsal: 10, edad: 40 },
  { equipoCodigoFifa: "CRO", nombre: "Joško Gvardiol", posicion: "Defensa", dorsal: 4, edad: 24 },
  { equipoCodigoFifa: "CRO", nombre: "Andrej Kramarić", posicion: "Delantero", dorsal: 9, edad: 34 },
  { equipoCodigoFifa: "CRO", nombre: "Dominik Livaković", posicion: "Portero", dorsal: 1, edad: 31 },
  { equipoCodigoFifa: "CRO", nombre: "Marcelo Brozović", posicion: "Mediocampista", dorsal: 11, edad: 33 },

  // Curazao (CUW)
  { equipoCodigoFifa: "CUW", nombre: "Leandro Bacuna", posicion: "Mediocampista", dorsal: 10, edad: 34 },
  { equipoCodigoFifa: "CUW", nombre: "Juninho Bacuna", posicion: "Mediocampista", dorsal: 7, edad: 28 },
  { equipoCodigoFifa: "CUW", nombre: "Rangelo Janga", posicion: "Delantero", dorsal: 9, edad: 34 },
  { equipoCodigoFifa: "CUW", nombre: "Eloy Room", posicion: "Portero", dorsal: 1, edad: 37 },
  { equipoCodigoFifa: "CUW", nombre: "Cuco Martina", posicion: "Defensa", dorsal: 2, edad: 36 },

  // Ecuador (ECU)
  { equipoCodigoFifa: "ECU", nombre: "Moisés Caicedo", posicion: "Mediocampista", dorsal: 23, edad: 24 },
  { equipoCodigoFifa: "ECU", nombre: "Piero Hincapié", posicion: "Defensa", dorsal: 3, edad: 24 },
  { equipoCodigoFifa: "ECU", nombre: "Enner Valencia", posicion: "Delantero", dorsal: 13, edad: 36 },
  { equipoCodigoFifa: "ECU", nombre: "Gonzalo Plata", posicion: "Delantero", dorsal: 19, edad: 25 },
  { equipoCodigoFifa: "ECU", nombre: "Alexander Domínguez", posicion: "Portero", dorsal: 22, edad: 39 },

  // Egipto (EGY)
  { equipoCodigoFifa: "EGY", nombre: "Mohamed Salah", posicion: "Delantero", dorsal: 10, edad: 33 },
  { equipoCodigoFifa: "EGY", nombre: "Mohamed Elneny", posicion: "Mediocampista", dorsal: 17, edad: 33 },
  { equipoCodigoFifa: "EGY", nombre: "Ahmed Hegazi", posicion: "Defensa", dorsal: 6, edad: 35 },
  { equipoCodigoFifa: "EGY", nombre: "Trezeguet", posicion: "Delantero", dorsal: 7, edad: 31 },
  { equipoCodigoFifa: "EGY", nombre: "Mohamed El-Shenawy", posicion: "Portero", dorsal: 1, edad: 37 },

  // Escocia (SCO)
  { equipoCodigoFifa: "SCO", nombre: "Andrew Robertson", posicion: "Defensa", dorsal: 3, edad: 32 },
  { equipoCodigoFifa: "SCO", nombre: "Scott McTominay", posicion: "Mediocampista", dorsal: 4, edad: 29 },
  { equipoCodigoFifa: "SCO", nombre: "John McGinn", posicion: "Mediocampista", dorsal: 7, edad: 31 },
  { equipoCodigoFifa: "SCO", nombre: "Kieran Tierney", posicion: "Defensa", dorsal: 6, edad: 29 },
  { equipoCodigoFifa: "SCO", nombre: "Angus Gunn", posicion: "Portero", dorsal: 1, edad: 30 },

  // Noruega (NOR)
  { equipoCodigoFifa: "NOR", nombre: "Erling Haaland", posicion: "Delantero", dorsal: 9, edad: 25 },
  { equipoCodigoFifa: "NOR", nombre: "Martin Ødegaard", posicion: "Mediocampista", dorsal: 10, edad: 27 },
  { equipoCodigoFifa: "NOR", nombre: "Alexander Sørloth", posicion: "Delantero", dorsal: 19, edad: 30 },
  { equipoCodigoFifa: "NOR", nombre: "Kristoffer Ajer", posicion: "Defensa", dorsal: 3, edad: 28 },
  { equipoCodigoFifa: "NOR", nombre: "Ørjan Nyland", posicion: "Portero", dorsal: 1, edad: 35 },

  // Nueva Zelanda (NZL)
  { equipoCodigoFifa: "NZL", nombre: "Chris Wood", posicion: "Delantero", dorsal: 9, edad: 34 },
  { equipoCodigoFifa: "NZL", nombre: "Liberato Cacace", posicion: "Defensa", dorsal: 2, edad: 25 },
  { equipoCodigoFifa: "NZL", nombre: "Joe Bell", posicion: "Mediocampista", dorsal: 14, edad: 25 },
  { equipoCodigoFifa: "NZL", nombre: "Michael Boxall", posicion: "Defensa", dorsal: 5, edad: 37 },
  { equipoCodigoFifa: "NZL", nombre: "Oli Sail", posicion: "Portero", dorsal: 1, edad: 30 },

  // Panamá (PAN)
  { equipoCodigoFifa: "PAN", nombre: "Adalberto Carrasquilla", posicion: "Mediocampista", dorsal: 8, edad: 27 },
  { equipoCodigoFifa: "PAN", nombre: "José Fajardo", posicion: "Delantero", dorsal: 17, edad: 32 },
  { equipoCodigoFifa: "PAN", nombre: "Michael Amir Murillo", posicion: "Defensa", dorsal: 2, edad: 30 },
  { equipoCodigoFifa: "PAN", nombre: "Harold Cummings", posicion: "Defensa", dorsal: 4, edad: 33 },
  { equipoCodigoFifa: "PAN", nombre: "Luis Mejía", posicion: "Portero", dorsal: 1, edad: 35 },

  // Paraguay (PAR)
  { equipoCodigoFifa: "PAR", nombre: "Miguel Almirón", posicion: "Mediocampista", dorsal: 10, edad: 32 },
  { equipoCodigoFifa: "PAR", nombre: "Gustavo Gómez", posicion: "Defensa", dorsal: 15, edad: 33 },
  { equipoCodigoFifa: "PAR", nombre: "Ángel Romero", posicion: "Delantero", dorsal: 11, edad: 33 },
  { equipoCodigoFifa: "PAR", nombre: "Óscar Romero", posicion: "Mediocampista", dorsal: 10, edad: 33 },
  { equipoCodigoFifa: "PAR", nombre: "Carlos Coronel", posicion: "Portero", dorsal: 1, edad: 29 },

  // Países Bajos (NED)
  { equipoCodigoFifa: "NED", nombre: "Virgil van Dijk", posicion: "Defensa", dorsal: 4, edad: 34 },
  { equipoCodigoFifa: "NED", nombre: "Frenkie de Jong", posicion: "Mediocampista", dorsal: 21, edad: 28 },
  { equipoCodigoFifa: "NED", nombre: "Memphis Depay", posicion: "Delantero", dorsal: 10, edad: 32 },
  { equipoCodigoFifa: "NED", nombre: "Matthijs de Ligt", posicion: "Defensa", dorsal: 3, edad: 26 },
  { equipoCodigoFifa: "NED", nombre: "Bart Verbruggen", posicion: "Portero", dorsal: 1, edad: 23 },

  // Portugal (POR)
  { equipoCodigoFifa: "POR", nombre: "Cristiano Ronaldo", posicion: "Delantero", dorsal: 7, edad: 41 },
  { equipoCodigoFifa: "POR", nombre: "Bruno Fernandes", posicion: "Mediocampista", dorsal: 8, edad: 31 },
  { equipoCodigoFifa: "POR", nombre: "Bernardo Silva", posicion: "Mediocampista", dorsal: 10, edad: 31 },
  { equipoCodigoFifa: "POR", nombre: "Rúben Dias", posicion: "Defensa", dorsal: 4, edad: 29 },
  { equipoCodigoFifa: "POR", nombre: "Diogo Costa", posicion: "Portero", dorsal: 1, edad: 26 },

  // Qatar (QAT)
  { equipoCodigoFifa: "QAT", nombre: "Almoez Ali", posicion: "Delantero", dorsal: 19, edad: 29 },
  { equipoCodigoFifa: "QAT", nombre: "Akram Afif", posicion: "Delantero", dorsal: 11, edad: 29 },
  { equipoCodigoFifa: "QAT", nombre: "Saad Al-Sheeb", posicion: "Portero", dorsal: 1, edad: 36 },
  { equipoCodigoFifa: "QAT", nombre: "Boualem Khoukhi", posicion: "Defensa", dorsal: 16, edad: 35 },
  { equipoCodigoFifa: "QAT", nombre: "Karim Boudiaf", posicion: "Mediocampista", dorsal: 12, edad: 35 },

  // Senegal (SEN)
  { equipoCodigoFifa: "SEN", nombre: "Sadio Mané", posicion: "Delantero", dorsal: 10, edad: 34 },
  { equipoCodigoFifa: "SEN", nombre: "Kalidou Koulibaly", posicion: "Defensa", dorsal: 3, edad: 34 },
  { equipoCodigoFifa: "SEN", nombre: "Édouard Mendy", posicion: "Portero", dorsal: 16, edad: 34 },
  { equipoCodigoFifa: "SEN", nombre: "Ismaïla Sarr", posicion: "Delantero", dorsal: 18, edad: 28 },
  { equipoCodigoFifa: "SEN", nombre: "Idrissa Gueye", posicion: "Mediocampista", dorsal: 5, edad: 36 },

  // Sudáfrica (RSA)
  { equipoCodigoFifa: "RSA", nombre: "Percy Tau", posicion: "Delantero", dorsal: 10, edad: 32 },
  { equipoCodigoFifa: "RSA", nombre: "Ronwen Williams", posicion: "Portero", dorsal: 1, edad: 34 },
  { equipoCodigoFifa: "RSA", nombre: "Teboho Mokoena", posicion: "Mediocampista", dorsal: 4, edad: 29 },
  { equipoCodigoFifa: "RSA", nombre: "Mothobi Mvala", posicion: "Defensa", dorsal: 5, edad: 31 },
  { equipoCodigoFifa: "RSA", nombre: "Evidence Makgopa", posicion: "Delantero", dorsal: 9, edad: 26 },

  // Suiza (SUI)
  { equipoCodigoFifa: "SUI", nombre: "Granit Xhaka", posicion: "Mediocampista", dorsal: 10, edad: 33 },
  { equipoCodigoFifa: "SUI", nombre: "Xherdan Shaqiri", posicion: "Delantero", dorsal: 23, edad: 34 },
  { equipoCodigoFifa: "SUI", nombre: "Yann Sommer", posicion: "Portero", dorsal: 1, edad: 37 },
  { equipoCodigoFifa: "SUI", nombre: "Manuel Akanji", posicion: "Defensa", dorsal: 5, edad: 30 },
  { equipoCodigoFifa: "SUI", nombre: "Breel Embolo", posicion: "Delantero", dorsal: 7, edad: 29 },

  // Túnez (TUN)
  { equipoCodigoFifa: "TUN", nombre: "Wahbi Khazri", posicion: "Delantero", dorsal: 10, edad: 35 },
  { equipoCodigoFifa: "TUN", nombre: "Ellyes Skhiri", posicion: "Mediocampista", dorsal: 17, edad: 31 },
  { equipoCodigoFifa: "TUN", nombre: "Youssef Msakni", posicion: "Delantero", dorsal: 7, edad: 35 },
  { equipoCodigoFifa: "TUN", nombre: "Montassar Talbi", posicion: "Defensa", dorsal: 3, edad: 26 },
  { equipoCodigoFifa: "TUN", nombre: "Aymen Dahmen", posicion: "Portero", dorsal: 1, edad: 28 },

  // Uruguay (URU)
  { equipoCodigoFifa: "URU", nombre: "Federico Valverde", posicion: "Mediocampista", dorsal: 15, edad: 27 },
  { equipoCodigoFifa: "URU", nombre: "Darwin Núñez", posicion: "Delantero", dorsal: 11, edad: 26 },
  { equipoCodigoFifa: "URU", nombre: "Ronald Araújo", posicion: "Defensa", dorsal: 4, edad: 27 },
  { equipoCodigoFifa: "URU", nombre: "Luis Suárez", posicion: "Delantero", dorsal: 9, edad: 39 },
  { equipoCodigoFifa: "URU", nombre: "Sergio Rochet", posicion: "Portero", dorsal: 23, edad: 33 },

  // Uzbekistán (UZB)
  { equipoCodigoFifa: "UZB", nombre: "Eldor Shomurodov", posicion: "Delantero", dorsal: 14, edad: 31 },
  { equipoCodigoFifa: "UZB", nombre: "Jaloliddin Masharipov", posicion: "Mediocampista", dorsal: 10, edad: 32 },
  { equipoCodigoFifa: "UZB", nombre: "Abdukholiqov", posicion: "Delantero", dorsal: 9, edad: 26 },
  { equipoCodigoFifa: "UZB", nombre: "Rustamjon Ashurmatov", posicion: "Defensa", dorsal: 5, edad: 28 },
  { equipoCodigoFifa: "UZB", nombre: "Utkir Yusupov", posicion: "Portero", dorsal: 1, edad: 32 }

];

/*
  BLOQUE 3: calendario oficial completo del Mundial 2026
  Campos requeridos por item:
  - fechaIso
  - estadio
  - ciudad
  - grupoNombre (opcional, null si no aplica)
  - equipoLocalCodigoFifa (opcional, null para "por definir")
  - equipoVisitanteCodigoFifa (opcional, null para "por definir")

  Ejemplo de estructura:
  {
    fechaIso: "2026-06-11T18:00:00.000Z",
    estadio: "Nombre Estadio",
    ciudad: "Ciudad",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "ESP",
    equipoVisitanteCodigoFifa: null
  }
*/

const CALENDARIO_OFICIAL_2026 = [
  // Jueves, 11 de junio 2026
  {
    fechaIso: "2026-06-11T21:00:00.000Z",
    estadio: "Estadio Ciudad de México",
    ciudad: "Ciudad de México",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "MEX",
    equipoVisitanteCodigoFifa: "RSA"
  },
  {
    fechaIso: "2026-06-12T04:00:00.000Z",
    estadio: "Estadio Guadalajara",
    ciudad: "Guadalajara",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "KOR",
    equipoVisitanteCodigoFifa: "PDEF_D"
  },

  // Viernes, 12 de junio 2026
  {
    fechaIso: "2026-06-12T19:00:00.000Z",
    estadio: "Estadio Toronto",
    ciudad: "Toronto",
    grupoNombre: "Grupo B",
    equipoLocalCodigoFifa: "CAN",
    equipoVisitanteCodigoFifa: "PDEF_A"
  },
  {
    fechaIso: "2026-06-13T04:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: "Grupo D",
    equipoLocalCodigoFifa: "USA",
    equipoVisitanteCodigoFifa: "PAR"
  },

  // Sábado, 13 de junio 2026
  {
    fechaIso: "2026-06-13T22:00:00.000Z",
    estadio: "Estadio Bahía de San Francisco",
    ciudad: "San Francisco",
    grupoNombre: "Grupo B",
    equipoLocalCodigoFifa: "QAT",
    equipoVisitanteCodigoFifa: "SUI"
  },
  {
    fechaIso: "2026-06-13T22:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: "Grupo C",
    equipoLocalCodigoFifa: "BRA",
    equipoVisitanteCodigoFifa: "MAR"
  },
  {
    fechaIso: "2026-06-14T01:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: "Grupo C",
    equipoLocalCodigoFifa: "HAI",
    equipoVisitanteCodigoFifa: "SCO"
  },
  {
    fechaIso: "2026-06-13T07:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: "Grupo D",
    equipoLocalCodigoFifa: "AUS",
    equipoVisitanteCodigoFifa: "PDEF_C"
  },

  // Domingo, 14 de junio 2026
  {
    fechaIso: "2026-06-14T19:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: "Grupo E",
    equipoLocalCodigoFifa: "GER",
    equipoVisitanteCodigoFifa: "CUW"
  },
  {
    fechaIso: "2026-06-14T21:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: "Grupo F",
    equipoLocalCodigoFifa: "NED",
    equipoVisitanteCodigoFifa: "JPN"
  },
  {
    fechaIso: "2026-06-14T23:00:00.000Z",
    estadio: "Estadio Filadelfia",
    ciudad: "Filadelfia",
    grupoNombre: "Grupo E",
    equipoLocalCodigoFifa: "CIV",
    equipoVisitanteCodigoFifa: "ECU"
  },
  {
    fechaIso: "2026-06-15T04:00:00.000Z",
    estadio: "Estadio Monterrey",
    ciudad: "Monterrey",
    grupoNombre: "Grupo F",
    equipoLocalCodigoFifa: "PDEF_B",
    equipoVisitanteCodigoFifa: "TUN"
  },

  // Lunes, 15 de junio 2026
  {
    fechaIso: "2026-06-15T16:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: "Grupo H",
    equipoLocalCodigoFifa: "ESP",
    equipoVisitanteCodigoFifa: "CPV"
  },
  {
    fechaIso: "2026-06-15T22:00:00.000Z",
    estadio: "Estadio Seattle",
    ciudad: "Seattle",
    grupoNombre: "Grupo G",
    equipoLocalCodigoFifa: "BEL",
    equipoVisitanteCodigoFifa: "EGY"
  },
  {
    fechaIso: "2026-06-15T22:00:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: "Grupo H",
    equipoLocalCodigoFifa: "KSA",
    equipoVisitanteCodigoFifa: "URU"
  },
  {
    fechaIso: "2026-06-16T04:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: "Grupo G",
    equipoLocalCodigoFifa: "IRN",
    equipoVisitanteCodigoFifa: "NZL"
  },

  // Martes, 16 de junio 2026
  {
    fechaIso: "2026-06-16T19:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: "Grupo I",
    equipoLocalCodigoFifa: "FRA",
    equipoVisitanteCodigoFifa: "SEN"
  },
  {
    fechaIso: "2026-06-16T22:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: "Grupo I",
    equipoLocalCodigoFifa: "PDEF_2",
    equipoVisitanteCodigoFifa: "NOR"
  },
  {
    fechaIso: "2026-06-17T02:00:00.000Z",
    estadio: "Estadio Kansas City",
    ciudad: "Kansas City",
    grupoNombre: "Grupo J",
    equipoLocalCodigoFifa: "ARG",
    equipoVisitanteCodigoFifa: "ALG"
  },
  {
    fechaIso: "2026-06-16T07:00:00.000Z",
    estadio: "Estadio Bahía de San Francisco",
    ciudad: "San Francisco",
    grupoNombre: "Grupo J",
    equipoLocalCodigoFifa: "AUT",
    equipoVisitanteCodigoFifa: "JOR"
  },

  // Miércoles, 17 de junio 2026
  {
    fechaIso: "2026-06-17T17:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: "Grupo K",
    equipoLocalCodigoFifa: "POR",
    equipoVisitanteCodigoFifa: "PDEF_1"
  },
  {
    fechaIso: "2026-06-17T21:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: "Grupo L",
    equipoLocalCodigoFifa: "ENG",
    equipoVisitanteCodigoFifa: "CRO"
  },
  {
    fechaIso: "2026-06-17T23:00:00.000Z",
    estadio: "Estadio Toronto",
    ciudad: "Toronto",
    grupoNombre: "Grupo L",
    equipoLocalCodigoFifa: "GHA",
    equipoVisitanteCodigoFifa: "PAN"
  },
  {
    fechaIso: "2026-06-18T04:00:00.000Z",
    estadio: "Estadio Ciudad de México",
    ciudad: "Ciudad de México",
    grupoNombre: "Grupo K",
    equipoLocalCodigoFifa: "UZB",
    equipoVisitanteCodigoFifa: "COL"
  },

  // Jueves, 18 de junio 2026
  {
    fechaIso: "2026-06-18T16:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "PDEF_D",
    equipoVisitanteCodigoFifa: "RSA"
  },
  {
    fechaIso: "2026-06-19T04:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: "Grupo B",
    equipoLocalCodigoFifa: "SUI",
    equipoVisitanteCodigoFifa: "PDEF_A"
  },
  {
    fechaIso: "2026-06-18T23:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: "Grupo B",
    equipoLocalCodigoFifa: "CAN",
    equipoVisitanteCodigoFifa: "QAT"
  },
  {
    fechaIso: "2026-06-19T04:00:00.000Z",
    estadio: "Estadio Guadalajara",
    ciudad: "Guadalajara",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "MEX",
    equipoVisitanteCodigoFifa: "KOR"
  },

  // Viernes, 19 de junio 2026
  {
    fechaIso: "2026-06-19T22:00:00.000Z",
    estadio: "Estadio Seattle",
    ciudad: "Seattle",
    grupoNombre: "Grupo D",
    equipoLocalCodigoFifa: "USA",
    equipoVisitanteCodigoFifa: "AUS"
  },
  {
    fechaIso: "2026-06-20T01:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: "Grupo C",
    equipoLocalCodigoFifa: "SCO",
    equipoVisitanteCodigoFifa: "MAR"
  },
  {
    fechaIso: "2026-06-20T01:00:00.000Z",
    estadio: "Estadio Filadelfia",
    ciudad: "Filadelfia",
    grupoNombre: "Grupo C",
    equipoLocalCodigoFifa: "BRA",
    equipoVisitanteCodigoFifa: "HAI"
  },
  {
    fechaIso: "2026-06-20T07:00:00.000Z",
    estadio: "Estadio Bahía de San Francisco",
    ciudad: "San Francisco",
    grupoNombre: "Grupo D",
    equipoLocalCodigoFifa: "PDEF_C",
    equipoVisitanteCodigoFifa: "PAR"
  },

  // Sábado, 20 de junio 2026
  {
    fechaIso: "2026-06-20T19:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: "Grupo F",
    equipoLocalCodigoFifa: "NED",
    equipoVisitanteCodigoFifa: "PDEF_B"
  },
  {
    fechaIso: "2026-06-20T21:00:00.000Z",
    estadio: "Estadio Toronto",
    ciudad: "Toronto",
    grupoNombre: "Grupo E",
    equipoLocalCodigoFifa: "GER",
    equipoVisitanteCodigoFifa: "CIV"
  },
  {
    fechaIso: "2026-06-21T03:00:00.000Z",
    estadio: "Estadio Kansas City",
    ciudad: "Kansas City",
    grupoNombre: "Grupo E",
    equipoLocalCodigoFifa: "ECU",
    equipoVisitanteCodigoFifa: "CUW"
  },
  {
    fechaIso: "2026-06-21T06:00:00.000Z",
    estadio: "Estadio Monterrey",
    ciudad: "Monterrey",
    grupoNombre: "Grupo F",
    equipoLocalCodigoFifa: "TUN",
    equipoVisitanteCodigoFifa: "JPN"
  },

  // Domingo, 21 de junio 2026
  {
    fechaIso: "2026-06-21T16:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: "Grupo H",
    equipoLocalCodigoFifa: "ESP",
    equipoVisitanteCodigoFifa: "KSA"
  },
  {
    fechaIso: "2026-06-21T22:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: "Grupo G",
    equipoLocalCodigoFifa: "BEL",
    equipoVisitanteCodigoFifa: "IRN"
  },
  {
    fechaIso: "2026-06-21T22:00:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: "Grupo H",
    equipoLocalCodigoFifa: "URU",
    equipoVisitanteCodigoFifa: "CPV"
  },
  {
    fechaIso: "2026-06-22T03:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: "Grupo G",
    equipoLocalCodigoFifa: "NZL",
    equipoVisitanteCodigoFifa: "EGY"
  },

  // Lunes, 22 de junio 2026
  {
    fechaIso: "2026-06-22T18:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: "Grupo J",
    equipoLocalCodigoFifa: "ARG",
    equipoVisitanteCodigoFifa: "AUT"
  },
  {
    fechaIso: "2026-06-22T21:00:00.000Z",
    estadio: "Estadio Filadelfia",
    ciudad: "Filadelfia",
    grupoNombre: "Grupo I",
    equipoLocalCodigoFifa: "FRA",
    equipoVisitanteCodigoFifa: "PDEF_2"
  },
  {
    fechaIso: "2026-06-23T00:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: "Grupo I",
    equipoLocalCodigoFifa: "NOR",
    equipoVisitanteCodigoFifa: "SEN"
  },
  {
    fechaIso: "2026-06-23T03:00:00.000Z",
    estadio: "Estadio Bahía de San Francisco Bay",
    ciudad: "San Francisco",
    grupoNombre: "Grupo J",
    equipoLocalCodigoFifa: "JOR",
    equipoVisitanteCodigoFifa: "ALG"
  },

  // Martes, 23 de junio 2026
  {
    fechaIso: "2026-06-23T19:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: "Grupo K",
    equipoLocalCodigoFifa: "POR",
    equipoVisitanteCodigoFifa: "UZB"
  },
  {
    fechaIso: "2026-06-23T20:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: "Grupo L",
    equipoLocalCodigoFifa: "ENG",
    equipoVisitanteCodigoFifa: "GHA"
  },
  {
    fechaIso: "2026-06-23T23:00:00.000Z",
    estadio: "Estadio Toronto",
    ciudad: "Toronto",
    grupoNombre: "Grupo L",
    equipoLocalCodigoFifa: "PAN",
    equipoVisitanteCodigoFifa: "CRO"
  },
  {
    fechaIso: "2026-06-24T04:00:00.000Z",
    estadio: "Estadio Guadalajara",
    ciudad: "Guadalajara",
    grupoNombre: "Grupo K",
    equipoLocalCodigoFifa: "COL",
    equipoVisitanteCodigoFifa: "PDEF_1"
  },

  // Miércoles, 24 de junio 2026
  {
    fechaIso: "2026-06-24T22:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: "Grupo B",
    equipoLocalCodigoFifa: "SUI",
    equipoVisitanteCodigoFifa: "CAN"
  },
  {
    fechaIso: "2026-06-24T22:00:00.000Z",
    estadio: "Estadio Seattle",
    ciudad: "Seattle",
    grupoNombre: "Grupo B",
    equipoLocalCodigoFifa: "PDEF_A",
    equipoVisitanteCodigoFifa: "QAT"
  },
  {
    fechaIso: "2026-06-24T22:00:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: "Grupo C",
    equipoLocalCodigoFifa: "SCO",
    equipoVisitanteCodigoFifa: "BRA"
  },
  {
    fechaIso: "2026-06-24T22:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: "Grupo C",
    equipoLocalCodigoFifa: "MAR",
    equipoVisitanteCodigoFifa: "HAI"
  },
  {
    fechaIso: "2026-06-25T03:00:00.000Z",
    estadio: "Estadio Ciudad de México",
    ciudad: "Ciudad de México",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "PDEF_D",
    equipoVisitanteCodigoFifa: "MEX"
  },
  {
    fechaIso: "2026-06-25T03:00:00.000Z",
    estadio: "Estadio Monterrey",
    ciudad: "Monterrey",
    grupoNombre: "Grupo A",
    equipoLocalCodigoFifa: "RSA",
    equipoVisitanteCodigoFifa: "KOR"
  },

  // Jueves, 25 de junio 2026
  {
    fechaIso: "2026-06-25T20:00:00.000Z",
    estadio: "Estadio Filadelfia",
    ciudad: "Filadelfia",
    grupoNombre: "Grupo E",
    equipoLocalCodigoFifa: "CUW",
    equipoVisitanteCodigoFifa: "CIV"
  },
  {
    fechaIso: "2026-06-25T20:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: "Grupo E",
    equipoLocalCodigoFifa: "ECU",
    equipoVisitanteCodigoFifa: "GER"
  },
  {
    fechaIso: "2026-06-25T21:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: "Grupo F",
    equipoLocalCodigoFifa: "JPN",
    equipoVisitanteCodigoFifa: "PDEF_B"
  },
  {
    fechaIso: "2026-06-25T21:00:00.000Z",
    estadio: "Estadio Kansas City",
    ciudad: "Kansas City",
    grupoNombre: "Grupo F",
    equipoLocalCodigoFifa: "TUN",
    equipoVisitanteCodigoFifa: "NED"
  },
  {
    fechaIso: "2026-06-26T04:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: "Grupo D",
    equipoLocalCodigoFifa: "PDEF_C",
    equipoVisitanteCodigoFifa: "USA"
  },
  {
    fechaIso: "2026-06-26T04:00:00.000Z",
    estadio: "Estadio Bahía de San Francisco",
    ciudad: "San Francisco",
    grupoNombre: "Grupo D",
    equipoLocalCodigoFifa: "PAR",
    equipoVisitanteCodigoFifa: "AUS"
  },

  // Viernes, 26 de junio 2026
  {
    fechaIso: "2026-06-26T19:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: "Grupo I",
    equipoLocalCodigoFifa: "NOR",
    equipoVisitanteCodigoFifa: "FRA"
  },
  {
    fechaIso: "2026-06-26T19:00:00.000Z",
    estadio: "Estadio Toronto",
    ciudad: "Toronto",
    grupoNombre: "Grupo I",
    equipoLocalCodigoFifa: "SEN",
    equipoVisitanteCodigoFifa: "PDEF_2"
  },
  {
    fechaIso: "2026-06-26T22:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: "Grupo H",
    equipoLocalCodigoFifa: "CPV",
    equipoVisitanteCodigoFifa: "KSA"
  },
  {
    fechaIso: "2026-06-27T03:00:00.000Z",
    estadio: "Estadio Guadalajara",
    ciudad: "Guadalajara",
    grupoNombre: "Grupo H",
    equipoLocalCodigoFifa: "URU",
    equipoVisitanteCodigoFifa: "ESP"
  },
  {
    fechaIso: "2026-06-27T06:00:00.000Z",
    estadio: "Estadio Seattle",
    ciudad: "Seattle",
    grupoNombre: "Grupo G",
    equipoLocalCodigoFifa: "EGY",
    equipoVisitanteCodigoFifa: "IRN"
  },
  {
    fechaIso: "2026-06-27T06:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: "Grupo G",
    equipoLocalCodigoFifa: "NZL",
    equipoVisitanteCodigoFifa: "BEL"
  },

  // Sábado, 27 de junio 2026
  {
    fechaIso: "2026-06-27T21:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: "Grupo L",
    equipoLocalCodigoFifa: "PAN",
    equipoVisitanteCodigoFifa: "ENG"
  },
  {
    fechaIso: "2026-06-27T21:00:00.000Z",
    estadio: "Estadio Filadelfia",
    ciudad: "Filadelfia",
    grupoNombre: "Grupo L",
    equipoLocalCodigoFifa: "CRO",
    equipoVisitanteCodigoFifa: "GHA"
  },
  {
    fechaIso: "2026-06-27T23:30:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: "Grupo K",
    equipoLocalCodigoFifa: "COL",
    equipoVisitanteCodigoFifa: "POR"
  },
  {
    fechaIso: "2026-06-27T23:30:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: "Grupo K",
    equipoLocalCodigoFifa: "PDEF_1",
    equipoVisitanteCodigoFifa: "UZB"
  },
  {
    fechaIso: "2026-06-28T03:00:00.000Z",
    estadio: "Estadio Kansas City",
    ciudad: "Kansas City",
    grupoNombre: "Grupo J",
    equipoLocalCodigoFifa: "ALG",
    equipoVisitanteCodigoFifa: "AUT"
  },
  {
    fechaIso: "2026-06-28T03:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: "Grupo J",
    equipoLocalCodigoFifa: "JOR",
    equipoVisitanteCodigoFifa: "ARG"
  },

  //🟩 DIECISÉISAVOS DE FINAL (Partidos 73–88)
  // Partido 73 – 28 junio – Los Ángeles (UTC-7)
  {
    fechaIso: "2026-06-29T02:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 74 – 29 junio – Boston (UTC-4)
  {
    fechaIso: "2026-06-29T23:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 75 – 29 junio – Monterrey (UTC-6)
  {
    fechaIso: "2026-06-30T01:00:00.000Z",
    estadio: "Estadio Monterrey",
    ciudad: "Monterrey",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 76 – 29 junio – Houston (UTC-5)
  {
    fechaIso: "2026-06-30T00:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 77 – 30 junio – Nueva York/Nueva Jersey (UTC-4)
  {
    fechaIso: "2026-07-01T23:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 78 – 30 junio – Dallas (UTC-5)
  {
    fechaIso: "2026-07-01T00:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 79 – 30 junio – Ciudad de México (UTC-6)
  {
    fechaIso: "2026-07-01T01:00:00.000Z",
    estadio: "Estadio Ciudad de México",
    ciudad: "Ciudad de México",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 80 – 1 julio – Atlanta (UTC-4)
  {
    fechaIso: "2026-07-01T23:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 81 – 1 julio – San Francisco (UTC-7)
  {
    fechaIso: "2026-07-02T02:00:00.000Z",
    estadio: "Estadio Bahía de San Francisco",
    ciudad: "San Francisco",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 82 – 1 julio – Seattle (UTC-7)
  {
    fechaIso: "2026-07-02T02:00:00.000Z",
    estadio: "Estadio Seattle",
    ciudad: "Seattle",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 83 – 2 julio – Toronto (UTC-4)
  {
    fechaIso: "2026-07-02T23:00:00.000Z",
    estadio: "Estadio Toronto",
    ciudad: "Toronto",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 84 – 2 julio – Los Ángeles (UTC-7)
  {
    fechaIso: "2026-07-03T02:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 85 – 2 julio – Vancouver (UTC-7)
  {
    fechaIso: "2026-07-03T02:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 86 – 3 julio – Miami (UTC-4)
  {
    fechaIso: "2026-07-03T23:00:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 87 – 3 julio – Kansas City (UTC-5)
  {
    fechaIso: "2026-07-04T00:00:00.000Z",
    estadio: "Estadio Kansas City",
    ciudad: "Kansas City",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 88 – 3 julio – Dallas (UTC-5)
  {
    fechaIso: "2026-07-04T00:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  //🟧 OCTAVOS DE FINAL (Partidos 89–96)
  // Partido 89 – 4 julio – Filadelfia (UTC-4)
  {
    fechaIso: "2026-07-04T23:00:00.000Z",
    estadio: "Estadio Filadelfia",
    ciudad: "Filadelfia",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 90 – 4 julio – Houston (UTC-5)
  {
    fechaIso: "2026-07-05T00:00:00.000Z",
    estadio: "Estadio Houston",
    ciudad: "Houston",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 91 – 5 julio – Nueva York/Nueva Jersey (UTC-4)
  {
    fechaIso: "2026-07-05T23:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 92 – 5 julio – Ciudad de México (UTC-6)
  {
    fechaIso: "2026-07-06T01:00:00.000Z",
    estadio: "Estadio Ciudad de México",
    ciudad: "Ciudad de México",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 93 – 6 julio – Dallas (UTC-5)
  {
    fechaIso: "2026-07-06T23:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 94 – 6 julio – Seattle (UTC-7)
  {
    fechaIso: "2026-07-07T02:00:00.000Z",
    estadio: "Estadio Seattle",
    ciudad: "Seattle",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 95 – 7 julio – Atlanta (UTC-4)
  {
    fechaIso: "2026-07-07T23:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 96 – 7 julio – Vancouver (UTC-7)
  {
    fechaIso: "2026-07-08T02:00:00.000Z",
    estadio: "Estadio BC Place Vancouver",
    ciudad: "Vancouver",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  //🟦 CUARTOS DE FINAL (Partidos 97–100)
    // Partido 97 – 9 julio – Boston (UTC-4)
  {
    fechaIso: "2026-07-09T23:00:00.000Z",
    estadio: "Estadio Boston",
    ciudad: "Boston",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 98 – 10 julio – Los Ángeles (UTC-7)
  {
    fechaIso: "2026-07-11T02:00:00.000Z",
    estadio: "Estadio Los Ángeles",
    ciudad: "Los Ángeles",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 99 – 11 julio – Miami (UTC-4)
  {
    fechaIso: "2026-07-11T23:00:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 100 – 11 julio – Kansas City (UTC-5)
  {
    fechaIso: "2026-07-12T00:00:00.000Z",
    estadio: "Estadio Kansas City",
    ciudad: "Kansas City",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  //🟧 SEMIFINALES (Partidos 101–102)
    // Partido 101 – 14 julio – Dallas (UTC-5)
  {
    fechaIso: "2026-07-14T23:00:00.000Z",
    estadio: "Estadio Dallas",
    ciudad: "Dallas",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  // Partido 102 – 15 julio – Atlanta (UTC-4)
  {
    fechaIso: "2026-07-15T23:00:00.000Z",
    estadio: "Estadio Atlanta",
    ciudad: "Atlanta",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  //🟫 TERCER PUESTO (Partido 103)
    // Partido 103 – 18 julio – Miami (UTC-4)
  {
    fechaIso: "2026-07-18T23:00:00.000Z",
    estadio: "Estadio Miami",
    ciudad: "Miami",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  },

  //🟪 FINAL (Partido 104)
    // Partido 104 – 19 julio – Nueva York/Nueva Jersey (UTC-4)
  {
    fechaIso: "2026-07-19T23:00:00.000Z",
    estadio: "Estadio Nueva York Nueva Jersey",
    ciudad: "East Rutherford",
    grupoNombre: null,
    equipoLocalCodigoFifa: null,
    equipoVisitanteCodigoFifa: null
  }

];

async function insertarEquiposReales() {
  // Pendiente: pegar datos reales y crear grupos/equipos en BD.
}

async function insertarJugadoresReales() {
  // Pendiente: pegar datos reales y crear 5 jugadores por selección.
}

async function insertarCalendarioOficial() {
  // Pendiente: pegar calendario oficial y crear partidos.
}

async function crearGrupos(grupos) {
  if (!Array.isArray(grupos) || grupos.length === 0) {
    return { count: 0 };
  }

  const data = grupos.map((grupo) => ({
    nombre: grupo.nombre,
  }));

  return prisma.grupo.createMany({
    data,
  });
}

async function crearEquipos(equipos) {
  if (!Array.isArray(equipos) || equipos.length === 0) {
    return { count: 0 };
  }

  const grupos = await prisma.grupo.findMany({
    select: { id: true, nombre: true },
  });
  const grupoIdPorNombre = new Map(grupos.map((grupo) => [grupo.nombre, grupo.id]));

  const data = equipos.map((equipo) => ({
    nombre: equipo.nombre,
    codigoFifa: equipo.codigoFifa,
    banderaUrl: equipo.banderaUrl,
    rankingFifa: equipo.rankingFifa ?? null,
    grupoId: equipo.grupoNombre ? (grupoIdPorNombre.get(equipo.grupoNombre) ?? null) : null,
  }));

  return prisma.equipo.createMany({
    data,
  });
}

async function crearJugadores(jugadores) {
  if (!Array.isArray(jugadores) || jugadores.length === 0) {
    return { count: 0 };
  }

  const equipos = await prisma.equipo.findMany({
    select: { id: true, codigoFifa: true },
  });
  const equipoIdPorCodigo = new Map(equipos.map((equipo) => [equipo.codigoFifa, equipo.id]));

  const data = jugadores
    .map((jugador) => {
      const equipoId = equipoIdPorCodigo.get(jugador.equipoCodigoFifa);
      if (!equipoId) {
        return null;
      }

      return {
        nombre: jugador.nombre,
        posicion: jugador.posicion,
        dorsal: jugador.dorsal,
        edad: jugador.edad,
        equipoId,
      };
    })
    .filter(Boolean);

  if (data.length === 0) {
    return { count: 0 };
  }

  return prisma.jugador.createMany({
    data,
  });
}

async function crearPartidos(partidos) {
  if (!Array.isArray(partidos) || partidos.length === 0) {
    return { count: 0 };
  }

  const [equipos, grupos] = await Promise.all([
    prisma.equipo.findMany({
      select: { id: true, codigoFifa: true },
    }),
    prisma.grupo.findMany({
      select: { id: true, nombre: true },
    }),
  ]);

  const equipoIdPorCodigo = new Map(equipos.map((equipo) => [equipo.codigoFifa, equipo.id]));
  const grupoIdPorNombre = new Map(grupos.map((grupo) => [grupo.nombre, grupo.id]));

  const data = partidos.map((partido, indice) => ({
    numeroOficial: indice + 1,
    estado: "PENDIENTE",
    golesLocal: 0,
    golesVisitante: 0,
    fecha: new Date(partido.fechaIso),
    estadio: partido.estadio,
    ciudad: partido.ciudad,
    grupoId: partido.grupoNombre ? (grupoIdPorNombre.get(partido.grupoNombre) ?? null) : null,
    equipoLocalId: partido.equipoLocalCodigoFifa
      ? (equipoIdPorCodigo.get(partido.equipoLocalCodigoFifa) ?? null)
      : null,
    equipoVisitanteId: partido.equipoVisitanteCodigoFifa
      ? (equipoIdPorCodigo.get(partido.equipoVisitanteCodigoFifa) ?? null)
      : null,
  }));

  return prisma.partido.createMany({
    data,
  });
}

async function main() {
  console.log("Plantilla de seed preparada para datos reales del Mundial 2026.");
  console.log(`Grupos cargados en plantilla: ${GRUPOS_REALES_2026.length}`);
  console.log(`Equipos cargados en plantilla: ${EQUIPOS_REALES_2026.length}`);
  console.log(`Jugadores cargados en plantilla: ${JUGADORES_REALES_2026.length}`);
  console.log(`Partidos cargados en plantilla: ${CALENDARIO_OFICIAL_2026.length}`);
  console.log("Funciones listas: crearGrupos, crearEquipos, crearJugadores, crearPartidos.");

  // SQLite no soporta skipDuplicates en createMany, por eso limpiamos y reinsertamos.
  await prisma.gol.deleteMany();
  await prisma.tarjeta.deleteMany();
  await prisma.jugador.deleteMany();
  await prisma.partido.deleteMany();
  await prisma.equipo.deleteMany();
  await prisma.grupo.deleteMany();

  await crearGrupos(GRUPOS_REALES_2026);
  await crearEquipos(EQUIPOS_REALES_2026);
  await crearJugadores(JUGADORES_REALES_2026);
  await crearPartidos(CALENDARIO_OFICIAL_2026);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
