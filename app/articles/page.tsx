"use client";

import { signOut, useSession } from "next-auth/react";

import React from "react";

export default function Articles() {
  const { data: session } = useSession();
    return (
      <>
      {session ? (
        <>
          <img
            src={session.user?.image as string}
            className="rounded-full h-20 w-20"
          ></img>
          <h1 className="text-3xl text-green-500 font-bold">
            Welcome back, {session.user?.name}
          </h1>
          <p className="text-2xl font-semibold">{session.user?.email}</p>
          <button
            onClick={() => signOut()}
            className="border border-black rounded-lg bg-red-400 px-5 py-1"
          >
            Sign Out
          </button>
        </>
      ) : (
        <>
          <h1 className="text-3xl text-green-500 font-bold">
            Not logged in
          </h1>
        </>
      )}
    </>
      
    )
  }
  