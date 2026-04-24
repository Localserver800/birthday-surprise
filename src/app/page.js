import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Soft background glow effects */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-pink-100 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-10 right-10 w-56 h-56 bg-pink-50 rounded-full blur-3xl opacity-80"></div>

      <div className="relative z-10 max-w-2xl text-center space-y-8">
        
       {/* Main Image Profile */}
        <div className="mx-auto w-56 h-56 relative bg-pink-50 rounded-full border-4 border-pink-200 shadow-xl overflow-hidden">
           <Image 
             src="/images/PHOTO-2026-04-23-18-58-29_1.jpg" 
             alt="Happy Birthday Beautiful" 
             fill
             className="object-cover"
             priority
           />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-pink-600 tracking-tight drop-shadow-sm">
          Happy Birthday, <br/> <span className="text-pink-400">Beautiful!</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-md mx-auto">
          Welcome to your special day. I created this little corner of the internet just to celebrate the amazing person you are.
        </p>

        <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4 items-center">
          <Link href="/letter">
            <button className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              Read Your Letter 💌
            </button>
          </Link>
          
          <Link href="/gallery">
            <button className="w-full sm:w-auto bg-white hover:bg-pink-50 text-pink-500 font-semibold py-4 px-8 rounded-full border-2 border-pink-200 shadow-md transition-all duration-300 transform hover:-translate-y-1">
              View Memories ✨
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}