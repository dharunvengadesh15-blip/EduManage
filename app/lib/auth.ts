
import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "edumanage-demo-secret-change-this"
);

export async function createToken(user: {
  id: number;
  name: string;
  email: string;
  role: string;
}) {
  return await new SignJWT(user)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(secret);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}

export async function getSession(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";

  const token = cookieHeader
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("edumanage_session="))
    ?.split("=")
    .slice(1)
    .join("=");

  if (!token) return null;

  return await verifyToken(token);
}
