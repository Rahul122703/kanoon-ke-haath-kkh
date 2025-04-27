"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { AppProvider } from "@/components/context";

const UnderDevelopmentPage = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen font-montserrat">
        <Navbar />
        <main className="flex-grow flex flex-col justify-center items-center p-8 mt-20 text-center">
          <Image
            src="/resources/pages/pagenotfound.svg" 
            alt="Under Development"
            width={400}
            height={300}
            className="max-w-full h-auto mb-8"
            priority
          />
          <h1 className="text-4xl font-bold mb-4 text-gray-800">Page Under Development 🚧</h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl">
            We're currently working hard to bring this page to life. Check back soon for updates!
          </p>
          <Link
            href="/"
            className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded shadow"
          >
            Go back to homepage
          </Link>
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
};

export default UnderDevelopmentPage;
