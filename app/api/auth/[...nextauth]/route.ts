import prisma from '@/lib/prisma';
import { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcrypt';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID!;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!;

export const authOption: NextAuthOptions = {  // Ensure it's exported properly
    session: {
        strategy: 'jwt',
        maxAge: 2 * 60 * 60, // 2 hours
    },
    providers: [
        GoogleProvider({
            clientId: GOOGLE_CLIENT_ID,
            clientSecret: GOOGLE_CLIENT_SECRET,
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
                email: { label: "Email", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials) return null;
                const { email, password } = credentials;

                try {
                    const user = await prisma.user.findUnique({
                        where: { email },
                    });

                    if (!user) {
                        console.log("User not found in DB");
                        throw new Error("User not found");
                    }

                    const isValidPassword = await bcrypt.compare(password, user.password);
                    if (!isValidPassword) {
                        console.error("Invalid password for:", email);
                        return null;
                    }

                    return {
                        id: user.user_id.toString(),
                        name: user.name,
                        email: user.email,
                        avatar: user.avatar,
                        role: user.role,  // Include role in user object
                    };
                } catch (error) {
                    console.error("Authorization error:", error);
                    throw new Error("Invalid credentials");
                }
            }
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                const dbUser = await prisma.user.findUnique({
                    where: { email: token.email as string },
                });
                if (dbUser) {
                    token.id = Number(dbUser.user_id);
                    token.role = dbUser.role; // Store role in JWT
                }
            }
            return token;
        },

        async session({ session, token }) {
            if (token?.id) {
                session.user = {
                    ...session.user,
                    user_id: Number(token.id),
                    role: token.role, // Ensure role is stored in session
                };  
            }
            return session;
        }
    },
    pages: {
        signIn: '/signup',
    }
};

const handler = NextAuth(authOption);
export { handler as GET, handler as POST };
export default authOption; // Ensure default export for `import authOption from ...`
