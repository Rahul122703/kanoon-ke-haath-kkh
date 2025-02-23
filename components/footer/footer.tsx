'use client'

import { useState, useEffect } from 'react'
import { Montserrat } from '@next/font/google'
import Image from 'next/image'
import Link from 'next/link'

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
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Left section */}
          <div className="lg:col-span-4">
            <h2 className="text-[#000000] text-2xl font-bold mb-2">KANOON KE HAATH</h2>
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

          {/* Center spacing */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Our Services section */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-[#000000]">
              <li><Link href="#" className="hover:text-gray-600">Blogs</Link></li>
              <li><Link href="#" className="hover:text-gray-600">Case Commentries</Link></li>
              <li><Link href="#" className="hover:text-gray-600">Acts</Link></li>
              <li><Link href="#" className="hover:text-gray-600">Products</Link></li>
              <li><Link href="#" className="hover:text-gray-600">Articles</Link></li>
            </ul>
          </div>

          {/* Contact Us section */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-[#000000]">
              <p className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+917078214478" className="hover:text-gray-600">+917078214478</a>
              </p>
              <p className="flex items-center gap-2">
                <span>✉️</span>
                <a href="mailto:lawblogs@kanoonkehaath.in" className="hover:text-gray-600 break-all">
                  lawblogs@kanoonkehaath.in
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="bg-gradient-to-r from-[#6096EC] to-[#1722A3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white text-right py-4">© 2024. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}