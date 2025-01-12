import  prisma  from '@/lib/prisma';
import { session } from '@/lib/session';
import { NextAuthOptions } from "next-auth";
import NextAuth from "next-auth";
import GoogleProvider from 'next-auth/providers/google';

const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID!
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET!


const authOption: NextAuthOptions={
    session:{
        strategy:'jwt'
    },
    providers:[
        GoogleProvider({
            clientId:GOOGLE_CLIENT_ID,
            clientSecret:GOOGLE_CLIENT_SECRET
        }),
        //Email
    ],
    callbacks:{
        async signIn({account, profile}) {
            if (!profile?.email){
                throw new Error("No Profile")
            }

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
}


const handler = NextAuth(authOption)
export { handler as GET, handler as POST }