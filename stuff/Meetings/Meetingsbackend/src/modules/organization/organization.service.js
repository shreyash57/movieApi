import prisma from "../../config/prisma.js";

export async function createOrganization(userId, name) {
  return prisma.organization.create({
    data: {
      name,
      members: { create: { userId, role: "ADMIN" } },
    },
    include: { members: true },
  });
}

export async function getOrganization(orgId) {
  return prisma.organization.findUnique({
    where: { id: orgId },
    include: { members: { include: { user: true } }, teams: true },
  });
}

export async function addMember(orgId, email, role) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("User with this email not found");

  const existing = await prisma.member.findUnique({
    where: { userId_organizationId: { userId: user.id, organizationId: orgId } },
  });
  if (existing) throw new Error("User already a member");

  return prisma.member.create({
    data: { userId: user.id, organizationId: orgId, role },
  });
}

export async function removeMember(orgId, memberId) {
  return prisma.member.delete({ where: { id: memberId } });
}

export async function createTeam(orgId, name) {
  return prisma.team.create({ data: { name, organizationId: orgId } });
}

export async function addTeamMember(teamId, memberId) {
  return prisma.teamMember.create({ data: { teamId, memberId } });
}