import express from "express";
import cors from "cors";
import { connectDatabase } from "./config/database";
import { UserController } from "./controllers/UserController";
import userRoutes from "./routes/userRoutes";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

connectDatabase();

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.json({ message: "funcionando" });
});

app.listen(PORT, () => {
  console.log("rodando na porta ", PORT);
});
