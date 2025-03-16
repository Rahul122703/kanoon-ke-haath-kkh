import { AppProvider } from "@/components/context";
import Navbar from "@/components/navbar/navbar";
import Hero from "@/components/hero/hero";
import LanguageSlider from "@/components/languageSlider/languageSlider";
import LanguageButtons from "@/components/languageButtons/languageButtons";
import Commentcarousel from "@/components/commentcarousel/commentcarousel";
import Cardsection from "@/components/cardsection/cardsection";
import blogData from "../components/cardsection/cardData";
import ProductList from "@/components/products/products";
import AboutSection from "@/components/About/about";
import Testimonial from "@/components/testimonial/testimonial";
import ContactUs from "@/components/contactus/contactus";
import Sub from "@/components/sub/sub";
import Footer from "@/components/footer/footer";

import "./globals.css";

import head from "next/head";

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
        <AboutSection/>
        <Testimonial />
        <ContactUs/>
        <Sub />
        <Footer />
      </AppProvider>
    </>
  );
}
