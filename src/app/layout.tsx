
import Footer from "./components/Footer/page";
import Navbar from "./components/Navbar/page";
import { ReactQueryProvider } from './components/ReactQueryProvider';
import "./globals.css";

export const metadata = {
  title: "My Next.js Project",
  description: "Learning Next.js basics step by step",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-900">
     
       <ReactQueryProvider>
          <Navbar />
          <main className="container mx-auto p-4 min-h-[calc(100vh-150px)]">
            {children}
          </main>
          <Footer />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
