import 'next-auth'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      email: string
      name?: string | null
      username: string
      avatar?: string | null
      isCreator: boolean
    }
  }
}
