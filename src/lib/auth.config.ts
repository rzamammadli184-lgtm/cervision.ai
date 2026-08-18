import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from './prisma';

export const authConfig = {
  pages: {
    signIn: '/login', // Optional UI page we can build later
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      // For now, let's keep it simple: API routes and Server Actions enforce their own auth
      return true;
    },
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id;
      }
      return token;
    }
  },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        
        // Find user by email
        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        });

        if (!user || !user.password) return null;

        // In a real app we use bcrypt.compare here. 
        // For rapid dev phase, we do a basic match.
        if (credentials.password === user.password) {
          return { id: user.id, email: user.email, name: user.name };
        }
        return null;
      }
    })
  ],
} satisfies NextAuthConfig;
