"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar/navbar"; // Corrected path
import Footer from "@/components/footer/footer";
import { AppProvider } from "@/components/context"; // Corrected path

const AuthErrorPage = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen font-montserrat">
        <Navbar />
        
        <main className="flex-grow flex flex-col justify-center items-center p-8 mt-20">
          <Image 
            src="/resources/pages/autherror.svg" 
            alt="Authentication Error" 
            width={400} 
            height={300} 
            className="max-w-full h-auto mb-8"
            priority
          />
          <Image 
            src="/resources/pages/autherrortext.svg" 
            alt="Authentication Error Text" 
            width={400} 
            height={100} 
            className="max-w-full h-auto mt-8"
            priority
          />
          <p className="text-2xl text-center mt-8 mb-12">
            Authentication failed. Please try logging in again or contact support if the problem persists.
          </p>
          <div className="flex gap-4">
            <Link 
              href="/login" 
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Back to Login
            </Link>
            <Link 
              href="/" 
              className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
            >
              Go to Homepage
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </AppProvider>
  );
};

export default AuthErrorPage;