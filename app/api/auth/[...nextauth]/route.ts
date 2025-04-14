import prisma from '@/lib/prisma';
import { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcrypt';

export const authOptions: NextAuthOptions = {
    session: {
        strategy: 'jwt',
        maxAge: 2 * 60 * 60, // 2 hours
    },
   // jwt: {
     //   encryption: false,  // Add this line
      //},
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code"
                },
            }
        }),
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                email: { label: "Email", type: "text", placeholder: "jsmith@example.com" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials: { email?: string; password?: string; username?: string }) {
                console.log("Received credentials:", credentials);
            
                // Extract email properly, supporting both `email` and `username`
                const email = credentials.email || (credentials as any).username; // Type assertion for flexibility
                const password = credentials.password;
            
                if (!email || !password) {
                    console.error("Missing email or password.");
                    return null;
                }
            
                try {
                    const user = await prisma.user.findUnique({
                        where: { email },
                    });
            
                    if (!user) {
                        console.log("User not found in DB:", email);
                        return null;
                    }
            
                    if (!user.password) {
                        console.error("User does not have a password set:", email);
                        return null;
                    }
            
                    const isValidPassword = await bcrypt.compare(password, user.password);
                    if (!isValidPassword) {
                        console.error("Invalid password for user:", email);
                        return null;
                    }
            
                    console.log("User authenticated:", email);
                    return {
                        id: user.user_id.toString(),
                        name: user.name,
                        email: user.email,
                        avatar: user.avatar,
                        role: user.role,
                    };
                } catch (error) {
                    console.error("Authorization error:", error);
                    return null;
                }
            }
            
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user?.email) {
                try {
                    const dbUser = await prisma.user.findUnique({
                        where: { email: user.email },
                    });
                    if (dbUser) {
                        token.id = dbUser.user_id.toString();
                        token.role = dbUser.role;
                    }
                } catch (error) {
                    console.error("Error fetching user from database in JWT callback:", error);
                }
            }
            return token;
        },

        async session({ session, token }) {
            if (token?.id) {
                session.user = {
                    ...session.user,
                    user_id: Number(token.id),
                    role: token.role,
                };
            }
            return session;
        }
    },
    pages: {
        signIn: '/signup',
    }
};

// ✅ Export named methods instead of default export
const handler = NextAuth(authOptions);
export const GET = handler;
export const POST = handler;
