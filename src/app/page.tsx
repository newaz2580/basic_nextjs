
import { Inter } from "next/font/google";
import Hero from "./hero/page";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <div className={inter.className}>
      <h1 className="text-3xl font-bold text-center">Welcome to My Next.js Project</h1>
      <p className="mt-2 text-center">This project covers all the Next.js basics.</p>
       <Hero/>
    </div>
  );
}
