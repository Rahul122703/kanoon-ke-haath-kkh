import { getUserSession } from "@/lib/session";
import Image from 'next/image';

export default async function Home() {
    const user = await getUserSession();

    if (!user) {
        return (
            <main className="">
                <a href="/api/v1/auth/signin/google" className="text-white underline">Sign in </a>
            </main>
        );
    }

    console.log(user,'user')

    return (
        <main className="">
            <h1>Welcome, {user.name}</h1>
            <p>Your email: {user.email}</p>
            <Image
                src={user?.image?? ''}
                width={100}
                height={100}
                alt="Avatar"
            />
        </main>
    );
}
