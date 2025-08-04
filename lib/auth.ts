// lib/auth.ts
import { NextResponse } from "next/server"

// Mock authentication utility
export async function authenticate(request: Request) {
  // In a real application, you would validate a token (e.g., JWT) from headers
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return { authenticated: false, response: NextResponse.json({ message: "Unauthorized" }, { status: 401 }) }
  }
  // Simulate token validation
  const token = authHeader.split(" ")[1]
  if (token === "valid-token") {
    // In a real app, decode token to get user info
    return { authenticated: true, user: { id: "user-123", role: "admin", organizationId: "org-abc" } }
  }
  return { authenticated: false, response: NextResponse.json({ message: "Invalid token" }, { status: 401 }) }
}

// Mock authorization middleware
export async function requireAuth(request: Request, requiredRole = "admin") {
  const authResult = await authenticate(request)
  if (!authResult.authenticated) {
    return { authorized: false, response: authResult.response }
  }
  // Simulate role-based authorization
  if (authResult.user?.role !== requiredRole) {
    return {
      authorized: false,
      response: NextResponse.json({ message: "Forbidden: Insufficient permissions" }, { status: 403 }),
    }
  }
  return { authorized: true, user: authResult.user }
}
