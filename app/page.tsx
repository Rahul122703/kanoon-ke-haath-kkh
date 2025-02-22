import { AppProvider } from "@/components/context";
import Navbar from "@/components/navbar/navbar";
import Hero from "@/components/hero/hero";
import LanguageSlider from "@/components/languageSlider/languageSlider";
import LanguageButtons from "@/components/languageButtons/languageButtons";
import CommentCarousel from "@/components/commentcarousel/commentcarousel";
import Cardsection from "@/components/blogcard/blogCards";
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
        <LanguageButtons active={true}/>
        <CommentCarousel />
        <Cardsection cardData={[]} />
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
