"use client"

import { createAuthClient } from "better-auth/react"
import { organization,jwt, twoFactor } from "better-auth/plugins"
import { admin as adminPlugin } from "better-auth/plugins"
import { roles } from "./permissions"
import { ac } from "./permissions";
export const { signIn, signUp, signOut, useSession, getSession } = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3000",
  plugins:[
    organization(),twoFactor(),jwt(),
        adminPlugin({
            ac,
            roles
        }),

  ]
})

// Helper function to check if user is authenticated
export const useAuth = () => {
  const session = useSession()

  return {
    user: session.data?.user,
    isLoading: session.isPending,
    isAuthenticated: !!session.data?.session,
    session: session.data?.session,
  }
}
