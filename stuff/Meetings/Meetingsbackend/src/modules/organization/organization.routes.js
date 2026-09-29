import express from "express";
import * as controller from "./organization.controller.js";
import { requireAuth } from "../../middleware/auth.middleware.js";

const router = express.Router();

router.use(requireAuth);

router.post("/", controller.createOrganization);
router.get("/:orgId", controller.getOrganization);
router.post("/:orgId/members", controller.addMember);
router.delete("/:orgId/members/:memberId", controller.removeMember);
router.post("/:orgId/teams", controller.createTeam);
router.post("/:orgId/teams/:teamId/members", controller.addTeamMember);

export default router;