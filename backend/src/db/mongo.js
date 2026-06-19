// Conexion a MongoDB Atlas (NoSQL): historial de actividades de las tareas
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);
let db = null;

async function getMongoDB() {
  if (!db) {
    await client.connect();
    db = client.db(process.env.MONGO_DB_NAME || "startupusil_nosql");
    console.log("Conectado a MongoDB Atlas");
  }
  return db;
}

module.exports = { getMongoDB };
