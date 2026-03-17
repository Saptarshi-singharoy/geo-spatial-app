import express from "express";
import { addBookByUserId } from "../controllers/book.controller.js";
import multer from "multer";
const upload = multer({ dest: "uploads/" }); // in-memory, no file saving yet

const router = express.Router();

router.post("/add-book", upload.array("images"), addBookByUserId);

export default router;
