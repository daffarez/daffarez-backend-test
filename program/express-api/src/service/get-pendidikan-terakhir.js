import { connection } from "../dbClient.js";

const query = `SELECT pendidikan.id_murid, murid.name, pendidikan.status as pendidikan_terakhir, murid.time_create, pendidikan.time_create as time_update from murid JOIN pendidikan ON murid.id=pendidikan.id_murid ORDER BY pendidikan.id_murid`;

export const getPendidikanTerakhir = async (_request, response) => {
  connection.connect();
  try {
    const data = await connection.query(query);
    // console.log("data", data);
    connection.end();
    response.status(200).json(data);
  } catch (error) {
    response.status(500).json({ error });
  }
};
