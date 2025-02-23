import { AppProvider } from "@/components/context"; // Import AppProvider

import LanguageButtons from "@/components/languageButtons/languageButtons";
import LanguageSlider from "@/components/languageSlider/languageSlider";
import Commentcarousel from "@/components/commentcarousel/commentcarousel";
import Cardsection from "@/components/blogcard/blogCards";
import Navbar from "@/components/navbar/navbar";
import Hero from "@/components/hero/hero";
import ProductList from "@/components/products/products";
import AboutSection from "@/components/About/about";
import Testimonial from "@/components/testimonial/testimonial";
import Pricing from "@/components/pricing/pricing";
import Sub from "@/components/sub/sub";
import Footer from "@/components/footer/footer";
import "./globals.css";

export default function Home() {
  return (
    <>
      <AppProvider>
        <Navbar />
        <Hero />
        <LanguageSlider />
        <LanguageButtons />
        <Commentcarousel />
        <Cardsection cardData={blogData} />
        <ProductList />
        <AboutSection />
        <Testimonial />
        <Pricing />
        <Sub />
        <Footer />
      </AppProvider>
    </>
  );
}
