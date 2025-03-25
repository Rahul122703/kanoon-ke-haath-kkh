"use client"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/navbar/navbar"; // Corrected path
import Footer from "@/components/footer/footer";
import { AppProvider } from "@/components/context"; // Corrected path
// Define the proper types for your navigation data
type SubLink = {
  label: string;
  url: string;
}

type NavLink = {
  page: string;
  links: SubLink[];
  tailwindClass?: string;
  symbol?: React.ReactElement;
}

const UnderDevelopmentPage = () => {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen font-montserrat">
        <Navbar />

        <main className="flex-grow flex flex-col justify-center items-center p-8 mt-20">
          <Image
            src="/resources/pages/pageunderdev.svg"
            alt="Page Under Development"
            width={400}
            height={300}
            className="max-w-full h-auto mb-8"
          />
          <h1 className="text-3xl font-bold mb-4">Page Under Development</h1>
          <p className="text-gray-600 text-center max-w-md mb-8">
            We're working hard to bring you something amazing. Please check back soon!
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
    
  
export default UnderDevelopmentPage