import  prisma  from '@/lib/prisma';
import { session } from '@/lib/session';
import { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcrypt';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID!
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!


const authOption: NextAuthOptions={
    session:{
        strategy:'jwt',
        maxAge: 2*60*60, // 1 * 24 * 60 * 60
    },
    providers:[
        // Google Auth
        GoogleProvider({
            clientId:GOOGLE_CLIENT_ID,
            clientSecret:GOOGLE_CLIENT_SECRET,
            authorization: {
                params: {
                  prompt: "consent",
                  access_type: "offline",
                  response_type: "code"
                },
            }
        }),
        // Email-Pass Auth
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: "Username", type: "text", placeholder: "jsmith" },
                password: { label: "Password", type: "password" }
              },
            async authorize(credentials,req) {
                //console.log(credentials)
                if (!credentials) return null;
                const { username, password } = credentials;
            
                try {
                    const user = await prisma.user.findUnique({
                        where: { name:username },
                    });
            
                    if (!user) {
                        throw new Error("User not found");
                    }
          
                    // Check if the user's email is not verified
                    if (!user.is_email_verified) {
                        throw new Error("User email not verified");
                    }
                    
                    // Check if the user's mobile is not verified
                    if (!user.is_mobile_verified) {
                        throw new Error("User mobile not verified");
                    }
                    
            
                    const passwordMatch = await bcrypt.compare(password, user.password as string );
                    if (!passwordMatch) {
                        throw new Error("Invalid credentials");
                    }
            
                    return {
                        id: user.user_id.toString(),
                        name: user.name,
                        email: user.email,
                        avatar: user.avatar,
                    };
                } catch (error) {
                    console.error("Authorization error:", error);
                    throw new Error("Invalid credentials");
                }
            }
                       
        }),

    ],
    callbacks:{
        async signIn({account, profile}) {
            console.log('signin',account,profile)
            if (account?.provider === 'google' && profile?.email) {
            // if (!profile?.email){
            //     throw new Error("No Profile")
            // }

            await prisma.user.upsert({
                where:{
                    email: profile.email,
                },
                create: {
                    email: profile.email,
                    name: profile.name as string, 
                    avatar: profile.image,
                },
                update: {
                    name: profile.name,
                    avatar: profile.image,
                },
            })
        }
            
            return true
        },

        async jwt({ token, user }) {
            if (user) {
                const dbUser = await prisma.user.findUnique({
                    where: { email: token.email as string },
                });
                if (dbUser) {
                    token.id = dbUser.user_id;
                }
            }
            return token;
        },


        async session({ session, token }: any) {
            if (token?.id) {
              session.user = {
                ...session.user,
                user_id: token.id,
              };
            }
            return session;
          }          
    },
    pages: {
        signIn: '/signup',
        // signOut: '/auth/signout',
        // error: '/auth/error', // Error code passed in query string as ?error=
        // verifyRequest: '/auth/verify-request', // (used for check email message)
        // newUser: '/auth/new-user' // New users will be directed here on first sign in (leave the property out if not of interest)
      }
}


const handler = NextAuth(authOption)
export { handler as GET, handler as POST }
