import { Router } from "express";
import { authenticate } from "../middleware/auth.js";

const router = Router();

router.get("/", authenticate, (req, res) => {
  res.json({
    message: "Protected data access granted",
    user: req.user,
  });
});

export default router;
