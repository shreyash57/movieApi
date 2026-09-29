import * as authService from "./auth.service.js";
import { signupSchema, loginSchema } from "./auth.validation.js";

export async function signup(req, res) {
  try {
    const data = signupSchema.parse(req.body);
    const result = await authService.signup(data);
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

export async function login(req, res) {
  try {
    const data = loginSchema.parse(req.body);
    const result = await authService.login(data);
    res.status(200).json(result);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}