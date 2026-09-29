import { z } from "zod";

export const createOrgSchema = z.object({
  name: z.string().min(2),
});

export const addMemberSchema = z.object({
  email: z.string().email(),
  role: z.enum(["ADMIN", "MANAGER", "MEMBER"]).default("MEMBER"),
});

export const createTeamSchema = z.object({
  name: z.string().min(2),
});