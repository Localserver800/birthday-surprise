import Image from 'next/image';
import Link from 'next/link';

export default function GalleryPage() {
  const memories = [
    { id: 1, src: '/images/PHOTO-2026-04-23-18-58-27.jpg', wish: 'Cheers to more amazing memories together!' },
    { id: 2, src: '/images/image1.jpeg', wish: 'May all your dreams come true.' },
    { id: 3, src: '/images/image0.jpeg', wish: 'Wishing you endless joy today!' },
    { id: 4, src: '/images/PHOTO-2026-04-23-18-58-28_1.jpg', wish: 'Keep shining your bright light.' },
    { id: 5, src: '/images/PHOTO-2026-04-23-18-58-28.jpg', wish: 'Praying for peace and success in this new chapter.' },
    { id: 6, src: '/images/PHOTO-2026-04-23-18-58-29.jpg', wish: 'You deserve the world today and always.' },
  ];

  return (
    <main className="min-h-screen bg-white py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4">
            A Journey of Smiles
          </h2>
          <p className="text-gray-500 text-lg">A few of my favorite moments and wishes for you.</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {memories.map((item) => (
            <div key={item.id} className="bg-pink-50 rounded-2xl shadow-md overflow-hidden transform hover:-translate-y-2 transition duration-300 border border-pink-100 flex flex-col">
              
              {/* Updated Image Container */}
              <div className="relative h-64 w-full bg-pink-100">
                <Image 
                  src={item.src} 
                  alt={`Birthday memory ${item.id}`} 
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
              
              <div className="p-6 bg-white flex-grow flex items-center justify-center">
                <p className="text-gray-700 text-center italic font-medium">
                  "{item.wish}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/">
            <button className="bg-pink-100 hover:bg-pink-200 text-pink-600 font-semibold py-3 px-8 rounded-full transition duration-300">
              ← Back to the Beginning
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}