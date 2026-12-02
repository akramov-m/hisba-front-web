import type { UserRole } from '~/types/auth'

declare module '#app' {
  interface PageMeta {
    roles?: UserRole[]
  }
}

export {}
