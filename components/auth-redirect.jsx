"use client"

import { useEffect } from "react"
import { authService } from "@/lib/auth"

export function AuthRedirect({ children, requireAuth = false, redirectTo = "/auth/login" }) {
  useEffect(() => {
    const isAuthenticated = authService.isAuthenticated()

    if (requireAuth && !isAuthenticated) {
      window.location.href = redirectTo
    } else if (!requireAuth && isAuthenticated && redirectTo === "/dashboard") {
      window.location.href = "/dashboard"
    }
  }, [requireAuth, redirectTo])

  return children
}
