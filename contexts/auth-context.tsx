"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"

// =====================================================
// TIPOS DE USUARIO
// =====================================================
export interface User {
  id: string
  email: string
  name: string
  plan: "gratis" | "profesional"
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  updatePlan: (plan: "gratis" | "profesional") => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// =====================================================
// ALMACENAMIENTO LOCAL
// Archivo: contexts/auth-context.tsx
// Para cambiar a base de datos real, modifica las funciones:
// - getStoredUsers()
// - saveUsers()
// - getStoredSession()
// - saveSession()
// =====================================================

const USERS_KEY = "cashflow_users"
const SESSION_KEY = "cashflow_session"

interface StoredUser extends User {
  password: string
}

// Genera un ID unico de forma segura.
// crypto.randomUUID() solo funciona en contextos seguros (HTTPS o localhost).
// Al ejecutar localmente por IP de red (ej: 192.168.x.x), no esta disponible,
// por eso usamos un fallback que funciona en cualquier contexto.
function generateId(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID()
    }
  } catch {
    // Ignorar y usar el fallback
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`
}

function getStoredUsers(): StoredUser[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    // Si los datos estan corruptos, reiniciar
    return []
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function getStoredSession(): User | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(SESSION_KEY)
  return data ? JSON.parse(data) : null
}

function saveSession(user: User | null) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

// =====================================================
// PROVEEDOR DE AUTENTICACIÓN
// =====================================================
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Cargar sesión al iniciar
  useEffect(() => {
    const session = getStoredSession()
    if (session) {
      setUser(session)
    }
    setIsLoading(false)
  }, [])

  // Iniciar sesión
  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const users = getStoredUsers()
    const foundUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase())

    if (!foundUser) {
      return { success: false, error: "No existe una cuenta con este correo electrónico" }
    }

    if (foundUser.password !== password) {
      return { success: false, error: "Contraseña incorrecta" }
    }

    const { password: _, ...userWithoutPassword } = foundUser
    setUser(userWithoutPassword)
    saveSession(userWithoutPassword)
    return { success: true }
  }

  // Registrar nuevo usuario
  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    const users = getStoredUsers()

    // Verificar si el email ya existe
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: "Ya existe una cuenta con este correo electrónico" }
    }

    // Validaciones
    if (password.length < 6) {
      return { success: false, error: "La contraseña debe tener al menos 6 caracteres" }
    }

    const newUser: StoredUser = {
      id: generateId(),
      email,
      name,
      password,
      plan: "gratis",
      createdAt: new Date().toISOString(),
    }

    users.push(newUser)
    saveUsers(users)

    const { password: _, ...userWithoutPassword } = newUser
    setUser(userWithoutPassword)
    saveSession(userWithoutPassword)

    return { success: true }
  }

  // Cerrar sesión
  const logout = () => {
    setUser(null)
    saveSession(null)
  }

  // Actualizar plan del usuario
  const updatePlan = (plan: "gratis" | "profesional") => {
    if (!user) return

    const users = getStoredUsers()
    const userIndex = users.findIndex((u) => u.id === user.id)

    if (userIndex !== -1) {
      users[userIndex].plan = plan
      saveUsers(users)

      const updatedUser = { ...user, plan }
      setUser(updatedUser)
      saveSession(updatedUser)
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updatePlan }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook para usar el contexto
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider")
  }
  return context
}
