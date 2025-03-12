'use client'

import { useState, useEffect } from 'react'
import { Montserrat } from 'next/font/google'
import Link from 'next/link'
import { FaInstagram, FaLinkedin, FaTelegram } from 'react-icons/fa'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export default function Footer() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    function handleResize() {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <footer className={`${montserrat.className} bg-[#EBF3FF] w-full`}>
      <div className="flex flex-col w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap w-full justify-between">
          {/* Left section - Logo & Socials */}
          <div className="flex flex-col w-full md:w-1/3 mb-8 md:mb-0">
            <h2 className="text-[#000000] text-2xl font-bold mb-2">KANOON KE HAATH</h2>
            <p className="text-sm text-gray-600 mb-6">Bridging laws across languages</p>

            {/* Social Media Links */}
            <div className="flex gap-4">
              <Link href="https://www.instagram.com/kanoonkehaath1/?igsh=MW9remF6ZXBnaXFseA%3D%3D#" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="text-[#E4405F] text-3xl hover:scale-110 transition-transform" />
              </Link>
              <Link href="https://www.linkedin.com/company/kanoon-ke-haath/" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="text-[#0077B5] text-3xl hover:scale-110 transition-transform" />
              </Link>
              <Link href="https://t.me/kanoonkehaath" target="_blank" rel="noopener noreferrer">
                <FaTelegram className="text-[#0088CC] text-3xl hover:scale-110 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right section - Our Services & Contact Us (aligned to rightmost) */}
          <div className="flex flex-wrap w-full md:w-2/3 justify-between md:justify-end gap-8">
            {/* Our Services */}
            <div className="flex flex-col w-full sm:w-auto">
              <h3 className="text-lg font-semibold mb-4">Our Services</h3>
              <ul className="flex flex-col space-y-2 text-[#000000]">
                <li className="whitespace-nowrap"><Link href="#" className="hover:text-gray-600">Blogs</Link></li>
                <li className="whitespace-nowrap"><Link href="#" className="hover:text-gray-600">Case Commentaries</Link></li>
                <li className="whitespace-nowrap"><Link href="#" className="hover:text-gray-600">Acts</Link></li>
                <li className="whitespace-nowrap"><Link href="#" className="hover:text-gray-600">Products</Link></li>
                <li className="whitespace-nowrap"><Link href="#" className="hover:text-gray-600">Articles</Link></li>
              </ul>
            </div>

            {/* Contact Us - Fully Right Aligned */}
            <div className="flex flex-col w-full sm:w-auto">
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="flex flex-col space-y-2 text-[#000000]">
                <p className="flex items-center gap-2">
                  <span>📞</span>
                  <a href="tel:+917078214478" className="hover:text-gray-600">+917078214478</a>
                </p>
                <p className="flex items-center gap-2">
                  <span>✉️</span>
                  <a href="mailto:lawblogs@kanoonkehaath.in" className="hover:text-gray-600 whitespace-nowrap">
                    lawblogs@kanoonkehaath.in
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="bg-gradient-to-r from-[#6096EC] to-[#1722A3]">
        <div className="flex justify-end w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white py-4">© 2024. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
