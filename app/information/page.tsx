"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
// import { useSession } from "next-auth/react";

import { Montserrat } from "@next/font/google"
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
})

const InformationPage = () => {
  const router = useRouter()
  // const { data: session, status } = useSession();
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   if (status === "unauthenticated") {
  //     router.push("/signin");
  //   } else if (status === "authenticated") {
  //     setLoading(false);
  //   }
  // }, [status, router]);

  const handleButtonClick = (infoType: string) => {
    router.push(`/information/${infoType}`)
  }

  // Function to handle continue button click
  const handleContinue = () => {
    router.push("/#")
  }

  // Define information buttons for first row
  const firstRowButtons = [
    { id: "rights", label: "Know Your Rights", icon: "resources/information/1.svg" },
    { id: "laws", label: "Key Laws", icon: "resources/information/2.svg" },
    { id: "procedures", label: "Legal Procedures", icon: "resources/information/3.svg" },
    { id: "documents", label: "Important Documents", icon: "resources/information/4.svg" },
    { id: "resources", label: "Free Resources", icon: "resources/information/5.svg" },
  ]

  // Define information buttons for second row
  const secondRowButtons = [
    { id: "faqs", label: "Common FAQs", icon: "resources/information/1.svg" },
    { id: "helplines", label: "Helplines", icon: "resources/information/2.svg" },
    { id: "consultations", label: "Get Consultation", icon: "resources/information/3.svg" },
    { id: "rights2", label: "Know Your Rights", icon: "resources/information/4.svg" },
    { id: "laws2", label: "Key Laws", icon: "resources/information/5.svg" },
  ]

  const [selectedButtons, setSelectedButtons] = useState<string[]>([])

  const toggleSelection = (id: string) => {
    if (selectedButtons.includes(id)) {
      setSelectedButtons(selectedButtons.filter((buttonId) => buttonId !== id))
    } else {
      setSelectedButtons([...selectedButtons, id])
    }
  }

  return (
    <div
      className={`parent h-[100vh] w-full flex flex-col justify-center items-center font-montserrat ${montserrat?.className} bg-[#F9FCFF]`}
    >
        <div className="mb-2">
            <Image src="/resources/kkh_logo.png" alt="KKH_LOGO" width={80} height={103} />
          </div>
          <div className="uppercase font-bold text-2xl tracking-wide">kanoon ke haath</div>
          <div className="uppercase text-sm text-gray-600">a multilingual legal blog</div>
      <div className="m-auto max-w-[95%] h-[80%] rounded-3xl overflow-hidden flex flex-col justify-between bg-white shadow-md">
        

        <div className="flex flex-col   justify-center p-8 flex-grow">
          <h2 className="text-2xl font-bold mb-2   ">Let's Learn More About You</h2>
          <p className="text-gray-600 mb-6">Select your interests</p>

          {/* First row of buttons */}
          <div className="grid grid-cols-5 gap-4 w-full mb-6">
            {firstRowButtons.map((button) => (
              <div key={button.id} className="flex flex-col items-center">
                <button
                  onClick={() => toggleSelection(button.id)}
                  className={`relative w-[120px] h-[120px] rounded-lg border ${
                    selectedButtons.includes(button.id) ? "border-[#4470F5] border-2" : "border-gray-300"
                  } bg-white hover:border-[#4470F5] hover:border-2 transition-colors flex flex-col items-center justify-center`}
                >
                  <Image src={`/${button.icon}`} alt={button.label} width={48} height={48} className="text-[#4470F5]" />
                  {selectedButtons.includes(button.id) && (
                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-[#4470F5] rounded-full flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </button>
                <span className="mt-2 text-sm">{button.label.split(" ")[0]}</span>
              </div>
            ))}
          </div>

          {/* Second row of buttons */}
          <div className="grid grid-cols-5 gap-4 w-full mb-8">
            {secondRowButtons.map((button) => (
              <div key={button.id} className="flex flex-col items-center">
                <button
                  onClick={() => toggleSelection(button.id)}
                  className={`relative w-[120px] h-[120px] rounded-lg border ${
                    selectedButtons.includes(button.id) ? "border-[#4470F5] border-2" : "border-gray-300"
                  } bg-white hover:border-[#4470F5] hover:border-2 transition-colors flex flex-col items-center justify-center`}
                >
                  <Image src={`/${button.icon}`} alt={button.label} width={48} height={48} className="text-[#4470F5]" />
                  {selectedButtons.includes(button.id) && (
                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-[#4470F5] rounded-full flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M10 3L4.5 8.5L2 6"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </button>
                <span className="mt-2 text-sm">{button.label.split(" ")[0]}</span>
              </div>
            ))}
          </div>
            <div className="flex flex-col items-center">
          <button 
            onClick={handleContinue}
            className="bg-[#4470F5]  text-white font-bold py-3 px-8 rounded-full w-64 hover:bg-[#3a60d3] transition-colors">
            CONTINUE
          </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InformationPage

