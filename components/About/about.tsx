import Image from 'next/image'

export default function AboutSection() {
  return (
    <div 
      className="relative overflow-hidden font-montserrat" // Applied the font to the whole component
      style={{ 
        width: '1432px',
        height: '793px',
        top: '4941px',
        left: '49px',
        borderRadius: '21px 21px 21px 21px',
        background: 'linear-gradient(108.18deg, #117A41 13.41%, #6CCC7F 96.04%)'
      }}
    >
      {/* About Us Heading */}
      <h1 
        className="absolute text-white font-light"
        style={{
          width: '367px',
          height: '54px',
          top: '64px',
          left: '64px',
          fontSize: '45px',
          lineHeight: '54px'
        }}
      >
        About Us
      </h1>
      
      {/* Image Container */}
      <div 
        className="absolute rounded-[20px] overflow-hidden"
        style={{
          width: '446px',
          height: '446px',
          top: '130px',
          left: '266px',
        }}
      >
        <Image
          src="/com.svg"
          alt="Students discussing in an educational setting"
          width={446}
          height={446}
          className="object-cover"
          priority
        />
      </div>
      
      {/* Content Section */}
      <div 
        className="absolute"
        style={{
          width: '453px',
          top: '130px',
          left: '759px',
        }}
      >
        <h2 
          className="text-white font-semibold tracking-wide uppercase"
          style={{
            width: '387px',
            height: '48px',
            fontSize: '32px',
            lineHeight: '48px'
          }}
        >
          Kanoon Ke Haath
        </h2>
        
        <p 
          className="text-white/90"
          style={{
            width: '453px',
            marginTop: '16px',
            fontSize: '18px',
            lineHeight: '27px'
          }}
        >
          We provide legal knowledge in over 11+ languages. We simplify articles, legal 
          acts, judgments, and case studies to help you understand the law. We aim to 
          break language barriers and make legal information easy to understand for 
          everyone. Whether you're a student, professional, or a curious learner, we offer 
          comprehensive legal resources.
        </p>
        
        <button 
          className="absolute text-white font-medium hover:opacity-90 transition-opacity uppercase"
          style={{
            width: '273px',
            height: '73px',
            left: '0px',
            top: '382px',
            backgroundColor: '#056F39',
            borderRadius: '47px',
            fontSize: '18px'
          }}
        >
          Learn More
        </button>
      </div>

      {/* Decorative Shape (SVG) */}
      <div 
        className="absolute"
        style={{ 
          width: '967px',
          height: '269px',
          top: '576px',
          left: '884px',
        }} 
      >
        <Image
          src="/fo.svg"
          alt="Decorative shape"
          width={967}
          height={269}
          priority
        />
      </div>

      {/* Horizontal Line */}
      <div 
        className="absolute"
        style={{ 
          width: '1314px',
          height: '0px',
          top: '845px',
          left: '59px',
          border: '1px solid rgba(0, 0, 0, 0.25)',
          transform: 'rotate(-0deg)'
        }} 
      />
    </div>
  )
}
