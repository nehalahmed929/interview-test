import { NextRequest, NextResponse } from 'next/server';

const VALID_TOKEN = '123';

// Hardcoded profile as per the test spec
const USER_PROFILE = {
  name:  'Alex Morgan',
  email: 'alex.morgan@example.com',
  role:  'Frontend Engineer',
  joinedAt: '2021-03-15',
};

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get('Authorization') ?? '';
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : null;

  if (!token) {
    return NextResponse.json(
      { message: 'Authorization header missing.' },
      { status: 401 }
    );
  }

  if (token !== VALID_TOKEN) {
    return NextResponse.json(
      { message: 'Invalid or expired token.' },
      { status: 403 }
    );
  }

  return NextResponse.json({ user: USER_PROFILE }, { status: 200 });
}