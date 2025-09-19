import { NextResponse } from 'next/server';
import { readUsers, writeUsers, StoredUser } from '@/lib/usersStore';
import bcrypt from 'bcryptjs';

export async function POST(request: Request) {
  try {
    const { username, email, password, isArtist } = await request.json();
    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const users = await readUsers();
    const existing = users.find(u => u.email.toLowerCase() === String(email).toLowerCase());
    if (existing) {
      return NextResponse.json({ error: 'Email already in use' }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newUser: StoredUser = {
      id: Date.now().toString(),
      username,
      email,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=random`,
      isArtist: Boolean(isArtist),
      followers: 0,
      following: 0,
      bio: Boolean(isArtist) ? 'Digital artist' : 'Art enthusiast',
      joinDate: new Date().toISOString().split('T')[0],
      passwordHash,
    };

    users.push(newUser);
    await writeUsers(users);

    const { passwordHash: _omit, ...safeUser } = newUser;
    return NextResponse.json({ user: safeUser }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

