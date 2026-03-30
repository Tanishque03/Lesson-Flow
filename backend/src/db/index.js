// require("dotenv").config();
// const { Pool } = require("pg");
// const { drizzle } = require("drizzle-orm/node-postgres");

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: {
//     rejectUnauthorized: false, // required for Neon
//   },
// });

// const db = drizzle(pool);

// module.exports = db;

import dotenv from "dotenv";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";

dotenv.config();


const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // required for Neon
  },
});

pool.connect()
  .then(() => console.log("DB connection successful!"))
  .catch(err => console.error("DB connection failed:", err));

const db = drizzle(pool);

export default db;