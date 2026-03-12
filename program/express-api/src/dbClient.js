import mysql from "mysql";

export const connection = mysql.createConnection({
  host: "165.245.189.103",
  user: "test",
  password: "test",
  database: "db_test",
});
