import * as SQLite from "expo-sqlite"

// Base de datos local (modo clásico, asíncrono)
export const db = SQLite.openDatabaseSync("campus_planner.db")
