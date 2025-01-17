import { Montserrat } from '@next/font/google';
import Image from 'next/image';
import Link from 'next/link';

// Initialize Montserrat font
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export default function Footer() {
  return (
    <div className={`${montserrat.className} relative`} style={{ width: '1542px', height: '360px', top: '8680px' }}>
      <div 
        className="relative w-full h-full bg-[#EBF3FF]"
        style={{ borderTop: '1px solid #E5E7EB' }}
      >
        {/* Kanoon Ke Haath Section */}
        <div style={{ position: 'absolute', width: '499px', height: '30px', top: '59px', left: '61px' }}>
          <h2 className="text-2xl font-bold">KANOON KE HAATH</h2>
        </div>

        {/* Tagline */}
        <div style={{ position: 'absolute', width: '193px', height: '76px', top: '102px', left: '61px' }}>
          <p className="text-sm text-gray-600">Bridging laws across languages</p>
        </div>

        {/* Social Icons Group */}
        <div style={{ position: 'absolute', width: '236.76px', height: '37.16px', top: '227px', left: '61px' }}>
          <Link href="#" className="block w-full h-full">
            <Image
              src="/social-icons.svg"
              alt="Social Media Icons"
              width={237}
              height={37}
              className="object-contain"
            />
          </Link>
        </div>

        {/* Services Section */}
        <div style={{ position: 'absolute', width: '246px', height: '18px', top: '63px', left: '958px' }}>
          <h3 className="text-lg font-semibold">Our Services</h3>
        </div>

        <div style={{ position: 'absolute', width: '176px', height: '165px', top: '95px', left: '960px' }}>
          <ul className="space-y-2">
            <li><Link href="#" className="hover:underline">Blogs</Link></li>
            <li><Link href="#" className="hover:underline">Case Commentaries</Link></li>
            <li><Link href="#" className="hover:underline">Acts</Link></li>
            <li><Link href="#" className="hover:underline">Products</Link></li>
            <li><Link href="#" className="hover:underline">Articles</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div style={{ position: 'absolute', width: '292px', height: '18px', top: '63px', left: '1187px' }}>
          <h3 className="text-lg font-semibold">Contact Us</h3>
        </div>

        <div style={{ position: 'absolute', width: '268px', height: '66px', top: '103px', left: '1220px' }}>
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

        {/* Footer Bar */}
        <div 
          style={{ 
            position: 'absolute',
            width: '1542px',
            height: '59px',
            bottom: '0',
            left: '0',
            background: 'linear-gradient(90deg, #6096EC 0%, #1722A3 100%)'
          }}
          className="text-white"
        >
          <div className="h-full flex items-center justify-end px-8">
            <p>© 2024. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
