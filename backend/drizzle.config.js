require("dotenv").config();

module.exports = {
  schema: "./src/db/schema.js",
  out: "./src/drizzle",
  dialect: "postgresql",  
  dbCredentials: {
    url: process.env.DATABASE_URL,  
  },
};