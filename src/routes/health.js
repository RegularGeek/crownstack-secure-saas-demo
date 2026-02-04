import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "Crownstack Secure SaaS Demo",
  });
});

export default router;
