import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import anthropicRouter from "./anthropic/index";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(anthropicRouter);

export default router;
