import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export async function GET() {
  try {
    // Get the cookie from the request
    const cookieStore =await cookies();
    const token =  cookieStore.get("token");

    if (!token) {
      return NextResponse.json(
        {  auth: false , user:null},
        {status: 400}
      );
    }

    const decoded = jwt.verify(token.value, JWT_SECRET);

    return NextResponse.json(
      { auth: true , user:{_id: decoded.id, name: decoded.name, role: decoded.role}},
      {status: 200}
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Invalid or expired token", error: error.message },
      { status: 400 }
    );
  }
}
