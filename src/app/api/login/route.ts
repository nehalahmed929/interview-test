import { NextRequest, NextResponse } from 'next/server';

// Hardcoded credentials as per the test spec
const VALID_USERNAME = process.env.VALID_USERNAME;
const VALID_PASSWORD = process.env.VALID_PASSWORD;
const AUTH_TOKEN     = process.env.AUTH_TOKEN;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { username, password } = body ?? {};

    if (!username || !password) {
      return NextResponse.json(
        { message: 'Username and password are required.' },
        { status: 400 }
      );
    }

    if (username !== VALID_USERNAME || password !== VALID_PASSWORD) {
      return NextResponse.json(
        { message: 'Invalid username or password.' },
        { status: 401 }
      );
    }

    return NextResponse.json({ token: AUTH_TOKEN }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: 'Malformed request body.' },
      { status: 400 }
    );
  }
}