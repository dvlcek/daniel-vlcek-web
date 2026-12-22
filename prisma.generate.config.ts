import { defineConfig } from "prisma/config";

// Client generation uses the checked-in schema without a database connection.
export default defineConfig({ schema: "prisma/schema.prisma" });
