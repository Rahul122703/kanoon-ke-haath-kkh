"use client";
import { useState } from "react";
import { toast } from "react-toastify";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters long";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const response = await fetch("/api/v1/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("Response data:", data);
      if (response.ok) {
        // setSubmitStatus('success');
        setFormData({ name: "", email: "", message: "" });
        console.log("Email sent successfully:", data);
        toast.success("Thank you! Your message has been sent successfully.");
      } else {
        setSubmitStatus("error");
        console.error("Error sending email:", data.error);
        toast.error(
          `Error: ${data.error || "Failed to send message. Please try again."}`
        );
      }

      // Clear status message after 5 seconds
      setTimeout(() => setSubmitStatus(""), 5000);
    } catch (error) {
      setSubmitStatus("error");
      console.error("Network error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen relative overflow-hidden"
      style={{
        backgroundImage: "url('/bg.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}>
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
            }}></div>

          {/* Right Section - Form */}
          <div className="w-full md:w-1/2 p-10 md:p-12">
            <div className="flex flex-col w-full">
              {/* Success/Error Messages */}
              {submitStatus === "success" && (
                <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-[31px] text-center font-montserrat">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-[31px] text-center font-montserrat">
                  Sorry, there was an error sending your message. Please try
                  again.
                </div>
              )}

              {/* Name Field */}
              <label className="font-montserrat font-medium text-black mb-[6px]">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full h-[44px] px-4 rounded-[31px] border ${
                  errors.name ? "border-red-500" : "border-[#00000040]"
                } bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#4470F5] font-montserrat text-[16px] leading-[20px] tracking-[-0.05em]`}
                placeholder="Enter your full name"
              />
              {errors.name && (
                <span className="text-red-500 text-sm mt-1 font-montserrat">
                  {errors.name}
                </span>
              )}

              {/* Email Field */}
              <label className="font-montserrat font-medium text-black mt-[16px] mb-[6px]">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full h-[44px] px-4 rounded-[31px] border ${
                  errors.email ? "border-red-500" : "border-[#00000040]"
                } bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#4470F5] font-montserrat text-[16px] leading-[20px] tracking-[-0.05em]`}
                placeholder="Enter your email address"
              />
              {errors.email && (
                <span className="text-red-500 text-sm mt-1 font-montserrat">
                  {errors.email}
                </span>
              )}

              {/* Message Field */}
              <label className="font-montserrat font-medium text-black mt-[16px] mb-[6px]">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`w-full h-[151px] p-4 rounded-[31px] border ${
                  errors.message ? "border-red-500" : "border-[#00000040]"
                } bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#4470F5] resize-none font-montserrat text-[16px] leading-[20px] tracking-[-0.05em]`}
                placeholder="Enter your message (minimum 10 characters)"
              />
              {errors.message && (
                <span className="text-red-500 text-sm mt-1 font-montserrat">
                  {errors.message}
                </span>
              )}

              {/* Submit Button */}
              <div className="flex justify-center mt-[20px]">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`flex items-center justify-center ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-[#4470F5] hover:bg-blue-700"
                  } text-white text-[16px] font-bold leading-[22px] px-12 py-3 rounded-[31px] shadow-md transition uppercase min-w-[120px]`}>
                  {isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Sending...
                    </div>
                  ) : (
                    "Submit"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
