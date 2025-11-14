import { Router } from "express";
import petsController from "../controllers/pets.controller.js";

const router = Router();

router.get("/", petsController.getPets);
router.get("/:pid", petsController.getPetById);

export default router;





