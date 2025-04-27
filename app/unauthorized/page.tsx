"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { AppProvider } from "@/components/context";

const UnauthorizedPage = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen font-montserrat">
        <Navbar />
        <main className="flex-grow flex flex-col justify-center items-center p-8 mt-20">
          <Image
            src="/resources/pages/pagenotfound.svg" // 👉 Use a relevant illustration here
            alt="Unauthorized Access"
            width={400}
            height={300}
            className="max-w-full h-auto mb-8"
            priority
          />
          <h1 className="text-4xl font-bold text-center text-red-600 mb-4">
            Access Denied
          </h1>
          <p className="text-2xl text-center mt-4 mb-12">
            You are not authorized to view this page.
          </p>
          <Link
            href="/"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Go back to homepage
          </Link>
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
};

export default UnauthorizedPage;
