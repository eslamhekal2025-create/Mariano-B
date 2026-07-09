import express from "express";
import multer from "multer";
import { 
  getPrograms, 
  getProgram, 
  createProgram, 
  getFilters 
} from "./programm.controller.js";

const programmRouter = express.Router();

// ✅ Multer محسّن

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });



programmRouter.post("/createProgram", upload.array("images", 8), createProgram);
programmRouter.get("/getPrograms", getPrograms);
programmRouter.get("/getFilters", getFilters);
programmRouter.get("/ProgramId/:id", getProgram);

export default programmRouter;