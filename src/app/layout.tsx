// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { FaFacebookF, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { AuthProvider } from './components/authcontext';
import Navbar from './components/Navbar';
import Link from 'next/link';


export const metadata: Metadata = {
  title: 'Emerald Counselling',
  description: 'Transforming lives through compassionate support.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col justify-between bg-white text-gray-800 font-sans">
        <AuthProvider>
         
{/* Header Section */}
<Navbar />
<header className="relative bg-[#FFE3E6] text-[#4b2e19] flex flex-col md:flex-row">
  {/* Left: Image Section */}
  <div
    className="w-full md:w-[50%] h-[50vh] md:h-auto bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://img.freepik.com/premium-photo/yoga-meditation-praying-hands-woman-zen-living-room-fitness-exercise-mindfulness-healing-peace-meditate-spiritual-calm-person-praying-namaste-self-care-wellness_590464-145773.jpg')",
    }}
  >
    {/* <div className="h-full w-full bg-black/10"></div> */}
  </div>

  {/* Right: Text Section */}
<div className="w-full md:w-[55%] flex flex-col justify-center items-center text-center px-8 md:px-16 py-12">
  <p className="uppercase font-bold text-3xl tracking-widest mb-8">
    Emerald Wellness Hub
  </p>
  <p className="italic text-xl tracking-widest text-[#7b6142] mb-2">
    Affordable, Accessible, Compassionate Counseling for Everyone
  </p>
  <p className="italic text-lg text-[#7b6142] mb-6">
    Your mental wellness matters — and help should be easy to reach.
  </p>
  <p className="text-xl md:text-2xl font-serif leading-tight text-[#4b2e19] max-w-2xl mb-6">
    At Emerald Wellness Hub, we believe that quality counseling should be available to everyone.
We provide affordable, personalized, and confidential counseling services to help you navigate life’s challenges and rediscover peace of mind. 
  </p>

  <p className="text-xl md:text-2xl font-serif leading-tight text-[#4b2e19] max-w-2xl">
    Our sessions are tailored to individual needs and can be held in-person or online, depending on your comfort and schedule.
You don’t have to face life alone — we’re here to listen, support, and walk with you toward healing and growth. 
  </p>

  <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
  <button className="bg-[#4b2e19] text-[#f9e6c2] px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#6a4a2e] transition">
    🌿 Book a Session
  </button>

  <button className="bg-[#d6a756] text-[#4b2e19] px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#c49a45] transition">
    💬 Talk to a Counselor
  </button>

  <button className="border-2 border-[#4b2e19] text-[#4b2e19] px-6 py-3 rounded-full font-semibold hover:bg-[#4b2e19] hover:text-[#f9e6c2] transition">
    📖 Learn More
  </button>
</div>

</div>
</header>  

{/* Transforming Lives Through Compassionate Support */}
<section className="bg-white text-center py-12 px-6 border-b border-yellow-200">
  <h2 className="text-3xl md:text-4xl font-extrabold text-yellow-800 drop-shadow-md">
    Transforming Lives Through Compassionate Support
  </h2>
  <p className="mt-4 max-w-xl mx-auto text-gray-700 text-base md:text-lg leading-relaxed">
    Discover how Emerald Counselling empowers your mental wellness journey with personalized, affordable, and empathetic care.
  </p>
  <div className="mt-8 flex justify-center">
   
 <Link href="/booksession">
  <button className="mt-10 bg-yellow-700 text-white font-semibold px-8 py-3 rounded-md shadow-lg hover:bg-yellow-800 transition">
    Get Started
  </button>
</Link>
  </div>
</section>


          {/* Main content */}
          <main className="flex-grow w-full">
          {children}
          </main>


         <footer className="bg-amber-900 text-amber-100 px-6 py-10">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
    
    {/* Logo or Title */}
    <div className="text-center md:text-left">
      <h4 className="text-xl font-bold font-serif text-white">Emerald Counselling</h4>
      <p className="text-sm mt-1">Your journey to emotional wellness begins with one step.</p>
    </div>

    {/* Contact Info */}
    <div className="text-center">
      <p className="text-sm">Contact us:</p>
      <a
        href="mailto:emeraldcounselling722@gmail.com"
        className="underline hover:text-yellow-400 block transition-colors duration-200"
      >
        emeraldcounselling722@gmail.com
      </a>
    
    </div>

    {/* Social Media */}
    <div className="text-center">
      <p className="text-sm mb-2">Connect with us</p>
      <div className="flex justify-center md:justify-start space-x-4 text-xl">
        <a
          href="https://wa.me/254716565814"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition"
          aria-label="WhatsApp"
        >
          <FaWhatsapp />
        </a>
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-400 transition"
          aria-label="Facebook"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-blue-300 transition"
          aria-label="Twitter"
        >
          <FaTwitter />
        </a>
      </div>
    </div>
  </div>

  {/* Bottom note */}
  <div className="border-t border-amber-700 mt-8 pt-4 text-center text-xs text-amber-300">
    © {new Date().getFullYear()}Emerald Wellness Hub | All Rights Reserved
  </div>
</footer>
        </AuthProvider>
      </body>
    </html>
  );
}
