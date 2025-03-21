"use client";

export default function ContactUs() {
  return (
    <div
      className="flex items-center justify-center min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: "url('/bg.svg')", // Background SVG from public folder
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Background Elements */}
      

      {/* Main Card */}
      <div className="w-full max-w-[985px] rounded-[31px] bg-[#FDFDFD] shadow-lg border border-[#00000040] relative z-10 mx-4">
        <div className="flex flex-col md:flex-row">
          
          {/* Left Section - Contact Text */}
          <div className="w-full md:w-1/2 p-10 md:p-12">
            <h2 className="font-montserrat font-medium text-[48px] leading-[49.23px] tracking-[-0.05em] text-black mb-6">
              Contact Us
            </h2>
            <p className="font-montserrat font-normal text-[24px] leading-[30.48px] tracking-[-0.05em] text-black">
              We provide legal knowledge in <br />
              over 11+ languages. We simplify <br />
              articles, legal acts, judgments, <br />
              and case studies to help you <br />
              understand the law.
            </p>
          </div>

          {/* Vertical Divider */}
          <div
            className="hidden md:block w-[1px] bg-[#00000040] border border-[#00000040] my-auto"
            style={{
              height: "468px",
              position: "relative",
              left: "0px",
              transform: "rotate(0deg)",
            }}
          ></div>

          {/* Right Section - Form */}
          <div className="w-full md:w-1/2 p-10 md:p-12">
            <form className="flex flex-col w-full">
              
              {/* Name Field */}
              <label className="font-montserrat font-medium text-black mb-[6px]">Name</label>
              <input
                type="text"
                className="w-full h-[44px] px-4 rounded-[31px] border border-[#00000040] bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#4470F5] font-montserrat text-[24px] leading-[30.48px] tracking-[-0.05em]"
              />
              
              {/* Email Field */}
              <label className="font-montserrat font-medium text-black mt-[16px] mb-[6px]">Email Address</label>
              <input
                type="email"
                className="w-full h-[44px] px-4 rounded-[31px] border border-[#00000040] bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#4470F5] font-montserrat text-[24px] leading-[30.48px] tracking-[-0.05em]"
              />
              
              {/* Message Field */}
              <label className="font-montserrat font-medium text-black mt-[16px] mb-[6px]">Message</label>
              <textarea
                className="w-full h-[151px] p-4 rounded-[31px] border border-[#00000040] bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#4470F5] resize-none font-montserrat text-[24px] leading-[30.48px] tracking-[-0.05em]"
              />
              
              {/* Submit Button */}
              <div className="flex justify-center mt-[20px]">
                <button
                  type="submit"
                  className="flex items-center justify-center bg-[#4470F5] text-white text-[16px] font-bold leading-[22px] px-12 py-3 rounded-[31px] shadow-md hover:bg-blue-700 transition uppercase"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
