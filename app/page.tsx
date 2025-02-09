import { getUserSession } from "@/lib/session";
import Image from "next/image";

import Navbar from "../components/navbar/navbar";
import Hero from "@/components/hero/hero";
import AboutSection from "../components/About/about";
import Testimonial from "@/components/testimonial/testimonial";
import Footer from "@/components/footer/footer";
import Sub from "@/components/sub/sub";
import Pricing from "@/components/pricing/pricing";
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
    <body className="  ">
      <Navbar />
      <Hero />
      <AboutSection/>
      <Testimonial/>
      <Pricing/>
      <Sub/>
      <Footer/>
    </body>
  );
}
