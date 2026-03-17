import express, { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();
import path from "path";
import employeeRouter from "./routes/employee.routes";

const app = express();

app.set("view engine", "EJS");
app.set("views", path.join(__dirname, "../src/views"));

app.use("/list", employeeRouter);

app.use((req: Request, res: Response) => {
  res.status(404).send("Invalid routes!");
});

const PORT = process.env.PORT;
if (!PORT) {
  throw new Error("Missing PORT");
}
app.listen(PORT, () => {
  console.log(`This server is running on http://localhost:${PORT}`);
});
