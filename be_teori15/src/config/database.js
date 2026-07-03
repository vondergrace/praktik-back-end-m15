import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const host = process.env.DB_HOST;
const dbname = process.env.DB_NAME;
const user = process.env.DB_USER;
const password = process.env.DB_PASSWORD;

const sequelize = new Sequelize(dbname, user, password, {
  host: host,
  dialect: "mysql",
  logging: false,
});

export default sequelize;
