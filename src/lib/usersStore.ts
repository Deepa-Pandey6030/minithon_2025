import { promises as fs } from 'fs';
import path from 'path';

export interface StoredUser {
  id: string;
  username: string;
  email: string;
  avatar: string;
  isArtist: boolean;
  followers: number;
  following: number;
  bio: string;
  joinDate: string;
  passwordHash: string;
}

const USERS_FILE = path.join(process.cwd(), 'src', 'data', 'users.json');

async function ensureFile(): Promise<void> {
  try {
    await fs.access(USERS_FILE);
  } catch {
    await fs.mkdir(path.dirname(USERS_FILE), { recursive: true });
    await fs.writeFile(USERS_FILE, JSON.stringify([]), 'utf8');
  }
}

export async function readUsers(): Promise<StoredUser[]> {
  await ensureFile();
  const data = await fs.readFile(USERS_FILE, 'utf8');
  try {
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed as StoredUser[] : [];
  } catch {
    return [];
  }
}

export async function writeUsers(users: StoredUser[]): Promise<void> {
  await ensureFile();
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

