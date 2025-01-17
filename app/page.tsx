import { getUserSession } from "@/lib/session";
import Image from 'next/image';

// image not gettig saved

export default async function Home() {
    const user = await getUserSession();

    if (!user) {
        return (
            <main className="text-white">
                <a href="/signup">Login/Register</a>
            </main>
        );
    }

    return (
        <main className="">
            <img
            src={user?.image as string}
            className="rounded-full h-20 w-20"
            ></img>
            <h1 className="text-3xl text-green-500 font-bold">
            Welcome back, {user?.name}
            </h1>
            <p className="text-2xl font-semibold">{user?.email}</p>

        </main>
    );
}
