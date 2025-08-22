const API_BASE_URL = process.env.NODE_ENV === "production" ? "https://your-domain.com/api" : "/api"

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`
    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    }

    if (config.body && typeof config.body === "object") {
      config.body = JSON.stringify(config.body)
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "API request failed")
      }

      return data
    } catch (error) {
      console.error("API Error:", error)
      throw error
    }
  }

  // Tasks API
  async getTasks(userId = "default") {
    return this.request(`/tasks?userId=${userId}`)
  }

  async createTask(taskData, userId = "default") {
    return this.request("/tasks", {
      method: "POST",
      body: { ...taskData, userId },
    })
  }

  async updateTask(taskId, updates) {
    return this.request(`/tasks/${taskId}`, {
      method: "PUT",
      body: updates,
    })
  }

  async deleteTask(taskId) {
    return this.request(`/tasks/${taskId}`, {
      method: "DELETE",
    })
  }

  // Analytics API
  async getAnalytics(userId = "default") {
    return this.request(`/analytics?userId=${userId}`)
  }

  // Auth API
  async getUser(userId = "default") {
    return this.request(`/auth?userId=${userId}`)
  }

  async createUser(userData) {
    return this.request("/auth", {
      method: "POST",
      body: userData,
    })
  }

  // Settings API
  async getSettings(userId = "default") {
    return this.request(`/settings?userId=${userId}`)
  }

  async updateSettings(settings, userId = "default") {
    return this.request("/settings", {
      method: "PUT",
      body: { ...settings, userId },
    })
  }
}

export const apiClient = new ApiClient()
