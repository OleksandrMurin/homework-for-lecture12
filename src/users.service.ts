const fs = require("fs/promises");
import path from "path";

const USERS_PATH = path.join(__dirname, "users.json");

export type User = {
  id: number;
  user: string;
  email: string;
};

export async function readUsers() {
  try {
    const raw = await fs.readFile(USERS_PATH, "utf-8");
    if (!raw.trim()) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (e) {
    throw e;
  }
}

export async function writeUsers(users: User[]) {
  const raw = JSON.stringify(users);
  await fs.writeFile(USERS_PATH, raw, "utf-8");
}
