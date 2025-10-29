import React from 'react'
import HomeCtc from './components/home-ctc'
import Numberplatesection from './components/Number-plate-section'
import Location from './components/location'
import BookingForm from './components/booking'
import DimensionsSection from "./components/diamension-section";

const page = () => {
  return (
    <div className='main'>
      <Numberplatesection />
      <DimensionsSection />
      <Location />
      <BookingForm />
      <HomeCtc />
      <div className='floating-icon'>
        <a href="https://wa.me/+919443447469" target="_blank" rel="noopener noreferrer">
          <img src="/images/WhatsApp-icon.webp" alt="WhatsApp Icon" className='whatsapp-icon icon' />
        </a>
        <a href="tel:9443447469" target="_blank" rel="noopener noreferrer">
          <img src="/images/call-icon.webp" alt="call Icon" className='call-icon icon' />
        </a>
      </div>
    </div>
  )
}

export default page

// "use client"


// import React, { useState, useEffect, use } from 'react';
// import { Home, RefreshCw, AlertTriangle } from 'lucide-react';

// export default function page() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   const handleRefresh = () => {
//     window.location.reload();
//   };

//   const handleGoHome = () => {
//     window.history.back();
//   };

//   return (
//     <div className="min-h-screen bg-white relative overflow-hidden">
//       {/* Subtle background pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="h-full w-full" style={{
//           backgroundImage: `
//             linear-gradient(rgba(251,191,36,0.1) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(251,191,36,0.1) 1px, transparent 1px)
//           `,
//           backgroundSize: '60px 60px'
//         }}></div>
//       </div>

//       {/* Floating elements */}
//       <div className="absolute inset-0">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-20 animate-pulse"
//             style={{
//               left: `${15 + i * 12}%`,
//               top: `${25 + i * 8}%`,
//               animationDelay: `${i * 0.4}s`,
//               animationDuration: `${2 + i * 0.2}s`
//             }}
//           ></div>
//         ))}
//       </div>

//       <div className="flex items-center justify-center min-h-screen p-4">
//         <div className={`text-center max-w-lg mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          
//           {/* Alert icon */}
//           <div className="flex justify-center mb-8">
//             <div className="relative">
//               <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
//                 <AlertTriangle className="w-10 h-10 text-white" />
//               </div>
//               <div className="absolute -inset-3 border-2 border-yellow-300 rounded-full animate-ping opacity-30"></div>
//             </div>
//           </div>

//           {/* 404 Number Plate */}
//           <div className="relative mb-8 inline-block">
//             <div className="bg-white border-4 border-gray-800 rounded-lg px-8 py-6 shadow-2xl transform hover:scale-105 transition-transform duration-300">
//               <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded text-xs font-bold mb-2 inline-block">
//                 ERROR
//               </div>
//               <div className="text-5xl md:text-6xl font-black text-gray-900 tracking-wider font-mono">
//                 <span className="animate-pulse">4</span>04
//               </div>
//             </div>
//             {/* Number plate bolts */}
//             <div className="absolute top-3 left-3 w-3 h-3 bg-gray-600 rounded-full shadow-inner"></div>
//             <div className="absolute top-3 right-3 w-3 h-3 bg-gray-600 rounded-full shadow-inner"></div>
//             <div className="absolute bottom-3 left-3 w-3 h-3 bg-gray-600 rounded-full shadow-inner"></div>
//             <div className="absolute bottom-3 right-3 w-3 h-3 bg-gray-600 rounded-full shadow-inner"></div>
//           </div>

//           {/* Error message */}
//           <div className="space-y-4 mb-10">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
//               Page Not Found
//             </h2>
//             <p className="text-lg text-gray-600 leading-relaxed">
//               The page you're looking for doesn't exist or has been moved.
//             </p>
//           </div>

//           {/* Action buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
//             <button
//               onClick={handleGoHome}
//               className="group flex items-center justify-center gap-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-lg font-bold hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
//             >
//               <Home className="w-5 h-5 group-hover:animate-pulse" />
//               Go Back Home
//             </button>
            
//             <button
//               onClick={handleRefresh}
//               className="group flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-bold hover:border-yellow-400 hover:bg-yellow-50 transition-all duration-300 transform hover:scale-105"
//             >
//               <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
//               Refresh Page
//             </button>
//           </div>

//           {/* Help text */}
//           <div className="bg-gray-50 border-l-4 border-yellow-400 p-6 rounded-lg text-left">
//             <h3 className="font-bold text-gray-900 mb-2">What can you do?</h3>
//             <ul className="text-gray-600 space-y-1 text-sm">
//               <li>• Check the URL for any typos</li>
//               <li>• Return to the homepage and navigate from there</li>
//               <li>• Contact support if you believe this is an error</li>
//             </ul>
//           </div>

//           {/* Status indicator */}
//           <div className="flex items-center justify-center gap-2 mt-8 text-gray-400 text-sm">
//             <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
//             HTTP Error 404
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }