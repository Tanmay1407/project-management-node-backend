import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./db/connection.js";

dotenv.config({
  path: ["./.env"],
});
const projectName = process.env.APPLICATION_NAME;
console.log(`Project Name: ${projectName}`);

const port = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Project Management Server Running on Port: ${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Error", err);
    process.exit(1);
  });
