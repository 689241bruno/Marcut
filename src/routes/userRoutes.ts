import { UserController } from "../controllers/UserController";
import { Router } from "express";

const router = Router();

router.get("/", async (req, res) => {
  const result = await UserController.getAllUsers();
  if (result.success) {
    return res.status(200).json(result.users);
  }

  return res.status(500).json({ error: result.error });
});

export default router;
