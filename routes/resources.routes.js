import { Router } from "express";
import { getAllResources, getResourceById, createResource, updateResource, deleteResource } from "../controllers/resources.controller.js";

const router = Router();

router.get("/", getAllResources);
router.get("/:id", getResourceById);
router.post("/", createResource);
router.patch("/:id", updateResource);
router.delete("/:id", deleteResource);

export default router;
