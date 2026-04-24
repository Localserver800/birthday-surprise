import Link from 'next/link';

export default function LetterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-pink-100 py-12 px-6 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Decorative background blobs for a soft glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-20 translate-x-1/3 translate-y-1/3"></div>

      {/* The Letter Card */}
      <div className="max-w-2xl w-full bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_20px_50px_-12px_rgba(236,72,153,0.2)] border border-pink-100/50 p-8 md:p-14 relative z-10">
        
        {/* Elegant Header */}
        <div className="text-center mb-10">
          <span className="text-pink-200 text-6xl font-serif leading-none absolute -top-4 left-1/2 transform -translate-x-1/2">"</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 pb-2 relative z-10 pt-4">
            Words from the Heart
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-pink-300 to-rose-300 mx-auto rounded-full mt-4 opacity-70"></div>
        </div>
        
        {/* Letter Content */}
        <div className="space-y-6 text-gray-700 text-lg md:text-xl leading-loose font-medium px-2 md:px-6">
          <p>
            <span className="text-5xl font-extrabold text-pink-400 float-left mr-3 mt-1 leading-none drop-shadow-sm">
              H
            </span>
            appy Birthday to a truly spectacular woman!
          </p>
          <p>
            As you celebrate another year of life today, I wanted to take a moment to remind you of just how incredible you are. You bring so much light, energy, and joy to the people around you. I’ve watched you grow, overcome challenges, and chase your goals, and I am so deeply proud of the person you are becoming.
          </p>
          <p>
            My prayer for you this year is that God continues to open doors of favor, peace, and unimaginable blessings for you. May He protect your steps, grant you the desires of your heart, and give you the strength to conquer any obstacles in your path. May this new age bring you closer to your dreams and fill your days with endless laughter and genuine love.
          </p>
          <p>
            Never doubt your worth or your potential. You are destined for greatness, and I am so grateful to be cheering you on. Enjoy your special day to the fullest—you deserve every bit of happiness coming your way!
          </p>
        </div>

        {/* Sign off area */}
        <div className="mt-12 text-right pr-6 md:pr-10 border-t border-pink-50 pt-6">
          <p className="text-pink-400 font-bold text-xl italic mb-1">With all my Saabo Dui,</p>
          <p className="text-gray-800 font-semibold text-lg">Remember 2 Be Wicked Today</p>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-16 flex flex-col items-center space-y-5">
          <Link href="/gallery">
            <button className="group relative px-10 py-4 font-bold text-white rounded-full bg-gradient-to-r from-pink-400 to-rose-400 shadow-lg hover:shadow-pink-400/50 hover:scale-105 transition-all duration-300">
              See Your Memories ✨
            </button>
          </Link>
          <Link href="/">
            <button className="text-sm font-medium text-gray-400 hover:text-pink-400 transition duration-300">
              ← Back to Home
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}