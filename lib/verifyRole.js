import { cookies } from "next/headers";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
  } catch {
    return null;
  }
}

// ✅ Only allow logged-in users with role "user"
export async function requireUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const payload = await verifyToken(token);

  if (!payload) {
    return { success: false, status: 401, message: "Unauthorized" };
  }
  if (payload.role !== "user") {
    return { success: false, status: 403, message: "Forbidden: only user allowed" };
  }
  return { success: true, user: payload };
}

// ✅ Only allow logged-in users with role "admin"
export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const payload = await verifyToken(token);

  if (!payload) {
    return { success: false, status: 401, message: "Unauthorized" };
  }
  if (payload.role !== "admin") {
    return { success: false, status: 403, message: "Forbidden: only admin allowed" };
  }
  return { success: true, user: payload };
}
