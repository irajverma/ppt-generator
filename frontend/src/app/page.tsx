import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-[#0a0a0a] text-white overflow-hidden relative">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero-bg.png"
          alt="Abstract Background"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#0a0a0a] z-10" />
      </div>

      <main className="flex flex-col items-center justify-center w-full z-20 pt-20 px-4 md:px-8">
        <div className="max-w-5xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mx-auto">
            <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-xs font-medium text-blue-200">AI-Powered V1.0</span>
          </div>

          {/* Hero Text */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-100 to-blue-200 drop-shadow-2xl">
            SlideStream
            <br />
            <span className="text-4xl md:text-6xl text-white/90">Presentations Reimagined</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed">
            Generate stunning, professional slides in seconds with the power of AI.
            Just type your topic, and let SlideStream handle the design.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-blue-500/25 ring-1 ring-white/20">
              Get Started for Free
            </button>
            <button className="px-8 py-4 rounded-xl bg-white/5 text-white font-semibold hover:bg-white/10 transition-all backdrop-blur-sm border border-white/10">
              View Demo
            </button>
          </div>

          {/* App Mockup */}
          <div className="relative mt-16 mx-auto max-w-4xl w-full aspect-[16/10] group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative h-full w-full rounded-2xl overflow-hidden border border-white/10 bg-black/50 backdrop-blur-sm shadow-2xl">
              <Image
                src="/assets/app-mockup.png"
                alt="SlideStream App Interface"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Elements (Decorative) */}
            <div className="absolute -top-12 -right-12 h-24 w-24 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-12 -left-12 h-32 w-32 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
          </div>

        </div>
      </main>

      <footer className="w-full py-8 text-center text-gray-500 text-sm z-20 relative">
        <p>© 2026 SlideStream. All rights reserved.</p>
      </footer>
    </div>
  );
}
