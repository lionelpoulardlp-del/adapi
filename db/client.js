// db/client.js
// Ce fichier crée la connexion à la base de données PostgreSQL.
// On utilise un "Pool" : une réserve de connexions réutilisables.

import pg from "pg";

const { Pool } = pg;

// On lit les infos de connexion depuis le fichier .env
export const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});
