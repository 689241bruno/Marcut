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

router.post("/signup", async (req, res) => {
  const { name, email, password, phone, role } = req.body;
  const result = await UserController.signUp(
    name,
    email,
    password,
    phone,
    role,
  );
  if (result.success) {
    return res.status(201).json({ user: result.user });
  }

  return res.status(400).json({ error: result.error });
});

router.post("/signin", async (req, res) => {
  const { email, password } = req.body;
  const result = await UserController.signIn(email, password);
  if (result.success) {
    return res.status(200).json({
      token: result.token,
      user: result.user,
    });
  }
  return res.status(401).json({ error: result.error });
});

export default router;
