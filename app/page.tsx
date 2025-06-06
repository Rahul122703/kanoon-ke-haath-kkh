// import { getUserSession } from "@/lib/session";
// import Image from "next/image";

//Importing components
import Navbar from "../components/navbar/navbar";
import Hero from "@/components/hero/hero";

import LanguageSlider from "@/components/languageSlider/languageSlider";
import LanguageButtons from "@/components/languageButtons/languageButtons";
import Commentcarousel from "@/components/commentcarousel/commentcarousel";
import Cardsection from "@/components/cardsection/cardsection";
import ProductList from "@/components/products/products";
import { AppProvider } from "@/components/context";

import AboutSection from "../components/About/about";
import Testimonial from "@/components/testimonial/testimonial";
import Footer from "@/components/footer/footer";
import ContactUs from "@/components/contactus/contactus";
import Sub from "@/components/sub/sub";

import "./globals.css";

// import CarouselDefault from "../components/hero/carousel/carousel";

// export default async function Home() {
//   const user = await getUserSession();

//   if (!user) {
//     return (
//       <main className="">
//         <Navbar />
//         <Hero />
//         <a href="/api/v1/auth/signin/google" className="text-white underline">
//           Sign <input type="text" />
//         </a>
//       </main>
//     );
//   }
//   console.log(user, "user");

//   return (
//     <main className="">
//       <h1>Welcome, {user.name}</h1>
//       <p>Your email: {user.email}</p>
//       <Image src={user?.image ?? ""} width={100} height={100} alt="Avatar" />
//     </main>
//   );
// }

export default function Home() {
  return (
    <>
      <AppProvider>
        <Navbar />
        <Hero />
        <LanguageSlider />
        <LanguageButtons />
        {/* <Commentcarousel /> */}
        {/* <Cardsection /> */}
        {/* <ProductList /> */}
        <AboutSection />
        <Testimonial />
        <ContactUs />
        <Sub />
        <Footer />
      </AppProvider>
    </>
  );
}
