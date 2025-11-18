import { defineConfig } from "drizzle-kit";

export default defineConfig({
    schema: "./Model/*.js",
    out: "./Drizzle",
    dialect: "mysql",
    dbCredentials: {
        url: process.env.DATABASE_URL,
    },
    verbose: true,
    strict: true,
});