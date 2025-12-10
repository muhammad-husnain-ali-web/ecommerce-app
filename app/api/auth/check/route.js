// app/api/auth/check/route.js
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token"); 

  if (!token) {
    return Response.json({ authenticated: false });
  }

  try {
    jwt.verify(token.value, process.env.JWT_SECRET);
    return Response.json({ authenticated: true });
  } catch (err) {
    return Response.json({ authenticated: false });
  }
}
