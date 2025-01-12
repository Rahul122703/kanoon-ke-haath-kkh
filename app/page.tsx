import { getUserSession } from "@/lib/session";
import Image from 'next/image';
import Signup from "@/components/auth/signup"

// image not gettig saved

export default async function Home() {
    const user = await getUserSession();

    if (!user) {
        return (
            <main className="">
                <Signup />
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
