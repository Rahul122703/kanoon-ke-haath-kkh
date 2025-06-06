"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useSession } from "next-auth/react";

import { Montserrat } from "@next/font/google";
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const InformationPage = () => {
  const router = useRouter();
  const { data: session } = useSession();
  const [organization, setOrganization] = useState("");
  const [selectedBackground, setSelectedBackground] = useState<string | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Function to handle continue button click
  const handleContinue = async () => {
    if (!selectedBackground) {
      setError("Please select your background");
      return;
    }

    if (!organization.trim()) {
      setError("Please enter your organization");
      return;
    }

    setIsSubmitting(true);
    setError("");
    const backgroundMapping: Record<string, string> = {
      student: "STUDENT",
      professional: "PROFESSIONAL",
      other: "OTHERS",
    };
    try {
      const response = await fetch("/api/v1/information/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          background:
            backgroundMapping[selectedBackground] || selectedBackground,
          organization: organization.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Failed to update information"
        );
      }

      router.push("/");
    } catch (error) {
      console.error("Error updating information:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to update information. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Define background buttons for first row
  const backgroundButtons = [
    {
      id: "student",
      label: "Student",
      icon: "resources/information/student.svg",
    },
    {
      id: "professional",
      label: "Professional",
      icon: "resources/information/professional.svg",
    },
    { id: "other", label: "Other", icon: "resources/information/other.svg" },
  ];

  const toggleBackgroundSelection = (id: string) => {
    setSelectedBackground(id === selectedBackground ? null : id);
  };

  return (
    <div
      className={`parent h-[100vh] w-full flex flex-col justify-center items-center font-montserrat ${montserrat?.className} bg-[#F9FCFF]`}>
      <div className="mb-2">
        <Image
          src="/resources/kkh_logo.png"
          alt="KKH_LOGO"
          width={80}
          height={103}
        />
      </div>
      <div className="uppercase font-bold text-2xl tracking-wide">
        kanoon ke haath
      </div>
      <div className="uppercase text-sm text-gray-600">
        a multilingual legal blog
      </div>
      <div className="m-auto max-w-[95%] h-[80%] rounded-3xl overflow-hidden flex flex-col justify-between bg-white shadow-md">
        <div className="flex flex-col justify-center p-8 flex-grow">
          <h2 className="text-2xl font-bold mb-2">
            Let's Learn More About You
          </h2>
          <p className="text-gray-600 mb-6">Select your background</p>

          {/* First row - Background buttons */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Background</h3>
            <div className="grid grid-cols-3 gap-4 w-full">
              {backgroundButtons.map((button) => (
                <div key={button.id} className="flex flex-col items-center">
                  <button
                    onClick={() => toggleBackgroundSelection(button.id)}
                    className={`relative w-[120px] h-[120px] rounded-lg border ${
                      selectedBackground === button.id
                        ? "border-[#4470F5] border-2"
                        : "border-gray-300"
                    } bg-white hover:border-[#4470F5] hover:border-2 transition-colors flex flex-col items-center justify-center`}>
                    <Image
                      src={`/${button.icon}`}
                      alt={button.label}
                      width={48}
                      height={48}
                      className="text-[#4470F5]"
                    />
                    {selectedBackground === button.id && (
                      <div className="absolute bottom-2 right-2 w-6 h-6 bg-[#4470F5] rounded-full flex items-center justify-center">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg">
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
                  <span className="mt-2 text-sm">{button.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Second row - Organization input */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3">ORGANISATION</h3>
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Enter your organization"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 py-2"
              />
            </div>
          </div>

          {error && (
            <div className="text-red-500 mb-4 text-center">{error}</div>
          )}

          <div className="flex flex-col items-center mt-8">
            <button
              onClick={handleContinue}
              disabled={isSubmitting}
              className={`bg-[#4470F5] text-white font-bold py-3 px-8 rounded-full w-64 hover:bg-[#3a60d3] transition-colors ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
              }`}>
              {isSubmitting ? "SAVING..." : "CONTINUE"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InformationPage;
