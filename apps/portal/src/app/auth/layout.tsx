'use client';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex bg-gray-50 font-sans">
      {/* Left side - Dynamic Banner */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 flex-col justify-center items-center relative overflow-hidden">
        {/* Decorative background elements using standard Tailwind */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-primary-600 rounded-full mix-blend-multiply filter blur-[80px] opacity-60"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-secondary-600 rounded-full mix-blend-multiply filter blur-[80px] opacity-60"></div>
        
        <div className="z-10 text-center px-12 max-w-xl text-white relative">
          <div className="bg-white/10 p-5 rounded-3xl inline-block mb-10 backdrop-blur-xl border border-white/20 shadow-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-14 w-14 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-5xl font-black mb-6 leading-tight tracking-tight drop-shadow-lg">
            Access the Next Generation Portal
          </h1>
          <p className="text-xl text-primary-100 font-medium drop-shadow">
            Manage your inventory, process orders, and connect with customers safely and efficiently.
          </p>
        </div>
      </div>

      {/* Right side - Auth Content */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="lg:hidden mb-8 flex justify-center">
             <div className="bg-primary/10 p-3 rounded-2xl inline-block">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
