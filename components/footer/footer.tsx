'use client'

import { useState, useEffect } from 'react'
import { Montserrat } from '@next/font/google'
import Image from 'next/image'
import Link from 'next/link'

// Initialize Montserrat font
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
    <footer className={`${montserrat.className} relative w-full bg-[#EBF3FF]`}>
      <div 
        className="relative w-full py-12 px-4 sm:px-6 md:px-8 lg:px-16"
        style={{ borderTop: '1px solid #E5E7EB' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Kanoon Ke Haath Section */}
            <div>
              <h2 className="text-2xl font-bold mb-4">KANOON KE HAATH</h2>
              <p className="text-sm text-gray-600 mb-6">Bridging laws across languages</p>
              <div className="w-full max-w-[236.76px]">
                <Link href="#" className="block w-full">
                  <Image
                    src="/social-icons.svg"
                    alt="Social Media Icons"
                    width={237}
                    height={37}
                    className="object-contain"
                  />
                </Link>
              </div>
            </div>

            {/* Services Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Our Services</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:underline">Blogs</Link></li>
                <li><Link href="#" className="hover:underline">Case Commentaries</Link></li>
                <li><Link href="#" className="hover:underline">Acts</Link></li>
                <li><Link href="#" className="hover:underline">Products</Link></li>
                <li><Link href="#" className="hover:underline">Articles</Link></li>
              </ul>
            </div>

            {/* Contact Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <span className="font-medium">📞</span>
                  <a href="tel:+917078214478" className="hover:underline">+917078214478</a>
                </p>
                <p className="flex items-center gap-2">
                  <span className="font-medium">✉️</span>
                  <a href="mailto:lawblogs@kanoonkehaath.in" className="hover:underline">lawblogs@kanoonkehaath.in</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div 
        className="w-full bg-gradient-to-r from-[#6096EC] to-[#1722A3] text-white py-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16">
          <div className="flex justify-end">
            <p>© 2024. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

