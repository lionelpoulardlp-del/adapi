import "dotenv/config";
import express from "express";
import swaggerUi from "swagger-ui-express";
import { swaggerOptions } from "./swagger.js";
import skillsRouter from "./routes/skills.routes.js";
import themesRouter from "./routes/themes.routes.js";
import resourcesRouter from "./routes/resources.routes.js";
import resourcesSkillsRouter from "./routes/resources_skills.routes.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Swagger Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerOptions));

app.use("/skills", skillsRouter);
app.use("/themes", themesRouter);
app.use("/resources", resourcesRouter);
app.use("/resources-skills", resourcesSkillsRouter);

app.listen(port, () => {
  console.log(`API sur http://localhost:${port}`);
  console.log(`Documentation Swagger: http://localhost:${port}/api-docs`);
});
