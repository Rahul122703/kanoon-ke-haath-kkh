"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/navbar"; // Updated path
import Footer from "@/components/footer/footer";
import { AppProvider } from "@/components/context"; // Updated path

const NotFoundPage = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen font-montserrat">
        <Navbar />
        <main className="flex-grow flex flex-col justify-center items-center p-8 mt-20">
          <Image
            src="/resources/pages/pagenotfound.svg"
            alt="Page Not Found"
            width={400}
            height={300}
            className="max-w-full h-auto mb-8"
            priority
          />
          <Image
            src="/resources/pages/pagenotfoundtext.svg"
            alt="Page Not Found Text"
            width={400}
            height={100}
            className="max-w-full h-auto mt-8"
            priority
          />
          <p className="text-2xl text-center mt-8 mb-12">
            We&apos;re sorry, but the page you&apos;re looking for cannot be found.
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

export default NotFoundPage;
