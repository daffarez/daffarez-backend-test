import express from "express";
import { getPendidikanTerakhir } from "./service/get-pendidikan-terakhir.js";

const app = express();

app.get("/pendidikan-terakhir", getPendidikanTerakhir);

app.listen(3000, () => {
  console.log("server runs on port 3000");
});
