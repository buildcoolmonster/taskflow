// Simple authentication utilities for demo purposes
// In a real app, you'd use a proper auth library like NextAuth.js or Auth0

export const AUTH_STORAGE_KEY = "taskflow_auth"

export const authService = {
  // Check if user is authenticated
  isAuthenticated() {
    if (typeof window === "undefined") return false
    const auth = localStorage.getItem(AUTH_STORAGE_KEY)
    return !!auth
  },

  // Get current user data
  getCurrentUser() {
    if (typeof window === "undefined") return null
    const auth = localStorage.getItem(AUTH_STORAGE_KEY)
    return auth ? JSON.parse(auth) : null
  },

  // Login user
  login(userData) {
    if (typeof window === "undefined") return
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData))
  },

  // Logout user
  logout() {
    if (typeof window === "undefined") return
    localStorage.removeItem(AUTH_STORAGE_KEY)
    window.location.href = "/"
  },

  // Register user
  register(userData) {
    if (typeof window === "undefined") return
    // In a real app, you'd make an API call here
    const user = {
      id: crypto.randomUUID(),
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      createdAt: new Date().toISOString(),
    }
    this.login(user)
    return user
  },
}

// Auth guard hook for protected routes
export const useAuthGuard = () => {
  const isAuthenticated = authService.isAuthenticated()
  const user = authService.getCurrentUser()

  const requireAuth = () => {
    if (!isAuthenticated) {
      window.location.href = "/auth/login"
      return false
    }
    return true
  }

  return {
    isAuthenticated,
    user,
    requireAuth,
    logout: authService.logout,
  }
}
