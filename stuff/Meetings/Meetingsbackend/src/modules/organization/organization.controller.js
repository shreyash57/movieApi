import * as orgService from "./organization.service.js";
import {
  createOrgSchema,
  addMemberSchema,
  createTeamSchema,
} from "./organization.validation.js";

export async function createOrganization(req, res) {
  try {
    const { name } = createOrgSchema.parse(req.body);
    const org = await orgService.createOrganization(req.user.userId, name);
    res.status(201).json(org);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function getOrganization(req, res) {
  try {
    const org = await orgService.getOrganization(req.params.orgId);
    if (!org) return res.status(404).json({ error: "Organization not found" });
    res.json(org);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function addMember(req, res) {
  try {
    const { email, role } = addMemberSchema.parse(req.body);
    const member = await orgService.addMember(req.params.orgId, email, role);
    res.status(201).json(member);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function removeMember(req, res) {
  try {
    await orgService.removeMember(req.params.orgId, req.params.memberId);
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function createTeam(req, res) {
  try {
    const { name } = createTeamSchema.parse(req.body);
    const team = await orgService.createTeam(req.params.orgId, name);
    res.status(201).json(team);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function addTeamMember(req, res) {
  try {
    const { memberId } = req.body;
    const teamMember = await orgService.addTeamMember(req.params.teamId, memberId);
    res.status(201).json(teamMember);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}