import { Router } from "express";
import { getAllResourcesSkills, createResourceSkill, deleteResourceSkill } from "../controllers/resources_skills.controller.js";

const router = Router();

router.get("/", getAllResourcesSkills);
router.post("/", createResourceSkill);
router.delete("/:resource_id/:skill_id", deleteResourceSkill);

export default router;
