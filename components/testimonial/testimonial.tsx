import Image from 'next/image'

export default function TestimonialCard() {
  return (
    <div className="relative" style={{ width: '1149px', height: '606px', top: '5911px', left: '196px' }}>
      {/* Main outer rectangle with light blue background */}
      <div 
        className="absolute inset-0 rounded-[20px]" 
        style={{ backgroundColor: '#DBE8FC' }}
      >
        {/* Image section */}
        <div 
          className="absolute rounded-l-[20px] overflow-hidden"
          style={{
            width: '561px',
            height: '306px',
            top: '35px', // 5946px - 5911px = 35px (relative positioning)
            left: '39px', // 235px - 196px = 39px (relative positioning)
          }}
        >
          <Image
            src="/co.svg"
            alt="Former Vice President giving a speech"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Rectangle 52 - Quote mark section */}
        <div 
          className="absolute rounded-bl-[20px]"
          style={{ 
            width: '483px',
            height: '306px',
            top: '35px', // 5946px - 5911px = 35px (relative positioning)
            left: '627px', // 823px - 196px = 627px (relative positioning)
            backgroundColor: '#4285F4'
          }}
        >
          <span className="absolute text-white text-[120px] font-serif leading-none top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-[-20px]">
            "
          </span>
        </div>

        {/* Rectangle 50 - Quote text section */}
        <div 
          className="absolute rounded-b-[20px]"
          style={{ 
            width: '1071px',
            height: '202px',
            top: '369px', // 6280px - 5911px = 369px (relative positioning)
            left: '39px', // 235px - 196px = 39px (relative positioning)
            backgroundColor: '#1967D2'
          }}
        >
          <blockquote className="text-white h-full flex flex-col justify-center px-10">
          <p className="text-2xl font-light text-center leading-relaxed mb-6">
                We are fortunate to have linguistic diversity in the country.
                Our linguistic diversity is our strength as our languages
                symbolize our cultural unity.
              </p>
              <footer className="text-xl text-center">
                - <strong>Former Vice President Venkaiah Naidu</strong>
              </footer>
          </blockquote>
        </div>
      </div>
    </div>
  )
}

