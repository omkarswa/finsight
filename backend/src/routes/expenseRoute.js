import express from "express";
const router = express.Router();

router.get("/", (req, res) => res.send("Expense route works!"));

export default router;
