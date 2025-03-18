"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { AppProvider } from "@/components/context";

const ServerError500Page = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen font-montserrat">
        <Navbar />
        
        <main className="flex-grow flex flex-col justify-center items-center p-8 mt-20">
          <Image
            src="/resources/pages/servererror500.svg"
            alt="Server Error"
            width={400}
            height={300}
            className="max-w-full h-auto mb-8"
          />
          <h1 className="text-3xl font-bold mb-4">Server Error</h1>
          <p className="text-gray-600 text-center max-w-md mb-8">
            We're experiencing some technical difficulties. Please try again later.
          </p>
          <Link 
            href="/"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Return to Home
          </Link>
        </main>

        <Footer />
      </div>
    </AppProvider>
  );
};

export default ServerError500Page;