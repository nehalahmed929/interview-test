import { NextRequest, NextResponse } from "next/server";
import { UserProfile } from "../../auth/types";

const VALID_TOKEN = process.env.VALID_TOKEN;

// Hardcoded profile as per the test spec
const USER_PROFILE: UserProfile = {
  name: process.env.USER_NAME ?? "",
  email: process.env.USER_EMAIL ?? "",
  role: process.env.USER_ROLE ?? "",
  joinedAt: process.env.USER_JOINED_AT ?? "",
};

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("Authorization") ?? "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;

  if (!token) {
    return NextResponse.json(
      { message: "Authorization header missing." },
      { status: 401 },
    );
  }

  if (token !== VALID_TOKEN) {
    return NextResponse.json(
      { message: "Invalid or expired token." },
      { status: 403 },
    );
  }

  return NextResponse.json({ user: USER_PROFILE }, { status: 200 });
}