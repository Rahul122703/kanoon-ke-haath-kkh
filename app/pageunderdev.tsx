"use client"
import Image from "next/image"
import Link from "next/link"
import Navbar from "@/components/navbar/navbar"
import { AppProvider } from "@/components/navbar/context"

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
            src="/resources/under-development.svg"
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

        <footer className="bg-[#EBF3FF] py-12 px-4 border-t border-[#E5E7EB]">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-between">
            <div className="flex-1 min-w-[200px] mb-8">
              <h2 className="text-2xl font-bold mb-2">KANOON KE HAATH</h2>
              <p className="mb-4">Bridging laws across languages</p>
              <Image src="/social-icons.svg" alt="Social Media Icons" width={237} height={37} />
            </div>
            <div className="flex-1 min-w-[200px] mb-8">
              <h3 className="text-xl font-semibold mb-4">Our Services</h3>
              <ul className="space-y-2">
                {["Blogs", "Case Commentaries", "Acts", "Products", "Articles"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-gray-600 hover:text-gray-900">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-1 min-w-[200px] mb-8">
              <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
              <p className="mb-2">
                📞{" "}
                <a href="tel:+917078214478" className="text-gray-600 hover:text-gray-900">
                  +917078214478
                </a>
              </p>
              <p>
                ✉️{" "}
                <a href="mailto:lawblogs@kanoonkehaath.in" className="text-gray-600 hover:text-gray-900">
                  lawblogs@kanoonkehaath.in
                </a>
              </p>
            </div>
          </div>
        </footer>
        <div className="bg-gradient-to-r from-[#6096EC] to-[#1722A3] text-white py-4 px-4 text-right">
          <p>© 2024. All rights reserved.</p>
        </div>
      </div>
    </AppProvider>
  )
}

export default UnderDevelopmentPage