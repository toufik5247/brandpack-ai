export default function Home() {
  return (
    <div className="min-h-screen bg-white w-full">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 md:px-16 py-4 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-sm z-50 w-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="font-bold text-xl text-gray-900">BrandPack <span className="text-violet-600">AI</span></span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">AI Design</a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Design Services</a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Printing</a>
          <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium">Pricing</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-gray-600 hover:text-gray-900 text-sm font-medium">Log in</button>
          <button className="bg-gray-900 hover:bg-gray-700 text-white px-5 py-2.5 rounded-full text-sm font-medium">
            Get Started Free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <div className="px-6 md:px-16 pt-14 pb-16 max-w-[1700px] mx-auto text-center opacity-0 animate-[fadeIn_0.8s_ease-out_forwards]">
        <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs px-4 py-1.5 rounded-full mb-6 font-medium border border-violet-100">
          ✨ AI-Powered Packaging Design Platform
        </div>
        <h1 className="text-3xl md:text-6xl font-bold text-gray-900 mb-4 leading-tight">
          Redefine Packaging
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-500">in a Conversation</span>
        </h1>
        <p className="text-gray-500 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Your All-in-One Platform for AI Design, Print-Ready Export, and Direct Manufacturing.
        </p>
        <div className="flex justify-center gap-4 mb-14">
          <button className="bg-gray-900 hover:bg-gray-700 text-white px-7 py-3.5 rounded-full text-base font-semibold shadow-lg">
            Get started for free
          </button>
          <button className="border border-gray-200 text-gray-700 px-7 py-3.5 rounded-full text-base font-medium hover:bg-gray-50">
            Watch demo ▶
          </button>
        </div>

        {/* Hero visual */}
        <div className="relative max-w-[1400px] mx-auto rounded-3xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1556740758-90de374c12ad?w=1920&q=80"
            alt="Small business owner packing product"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute left-8 bottom-8 bg-white rounded-2xl shadow-xl p-3 w-40">
            <img src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=200&q=80" alt="Generated design" className="w-full h-28 object-cover rounded-xl mb-2" />
            <p className="text-xs font-semibold text-gray-900">Generated Design</p>
            <p className="text-[10px] text-gray-400">In 30 seconds</p>
          </div>
          <div className="absolute right-8 top-8 bg-white rounded-2xl px-4 py-2.5 shadow-lg text-sm text-gray-700 max-w-[220px]">
            💬 "Design a kraft box for organic soap"
          </div>
          <div className="absolute right-8 bottom-8 bg-white rounded-2xl shadow-xl p-3 w-44">
            <div className="bg-gray-100 rounded-lg h-20 mb-2 flex items-center justify-center text-2xl">🎨</div>
            <p className="text-xs font-semibold text-gray-900">Editing live</p>
            <p className="text-[10px] text-gray-400">Real-time preview</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="flex justify-center gap-16 md:gap-32 py-10 border-y border-gray-100 w-full">
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-gray-900">10K+</div>
          <div className="text-gray-500 text-sm mt-1">Designs Created</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-gray-900">28+</div>
          <div className="text-gray-500 text-sm mt-1">Product Types</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-gray-900">150+</div>
          <div className="text-gray-500 text-sm mt-1">Countries</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-bold text-gray-900">4.9★</div>
          <div className="text-gray-500 text-sm mt-1">User Rating</div>
        </div>
      </div>

      {/* Real Packaging Examples - staggered/floating animation */}
      <div className="max-w-[1700px] mx-auto px-8 md:px-16 py-20">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-4">Real Designs, Real Results</h2>
        <p className="text-center text-gray-500 mb-14 text-lg md:text-xl">From food to skincare — BrandPack AI handles every category</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group opacity-0 animate-[floatIn_0.6s_ease-out_0.1s_forwards]">
            <img src="https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80" alt="Chips packaging design" className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
            <div className="p-4 bg-white">
              <p className="font-semibold text-gray-900">Snack & Chips Bag</p>
              <p className="text-sm text-gray-500">Mylar pouch, food-grade</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-5 transition-all duration-500 group opacity-0 animate-[floatIn_0.6s_ease-out_0.2s_forwards] md:mt-6">
            <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80" alt="Skincare jar packaging" className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
            <div className="p-4 bg-white">
              <p className="font-semibold text-gray-900">Skincare Jar Label</p>
              <p className="text-sm text-gray-500">Print-ready CMYK file</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group opacity-0 animate-[floatIn_0.6s_ease-out_0.3s_forwards]">
            <img src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&q=80" alt="Medicine box packaging" className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
            <div className="p-4 bg-white">
              <p className="font-semibold text-gray-900">Medicine Box Design</p>
              <p className="text-sm text-gray-500">Pharma-compliant layout</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-5 transition-all duration-500 group opacity-0 animate-[floatIn_0.6s_ease-out_0.4s_forwards] md:mt-6">
            <img src="https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=400&q=80" alt="Tea box packaging" className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
            <div className="p-4 bg-white">
              <p className="font-semibold text-gray-900">Tea Box Packaging</p>
              <p className="text-sm text-gray-500">Premium kraft finish</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 group opacity-0 animate-[floatIn_0.6s_ease-out_0.5s_forwards]">
            <img src="https://images.unsplash.com/photo-1471943311424-646960669fbc?w=400&q=80" alt="Honey jar label" className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
            <div className="p-4 bg-white">
              <p className="font-semibold text-gray-900">Honey Jar Label</p>
              <p className="text-sm text-gray-500">Organic & natural style</p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-5 transition-all duration-500 group opacity-0 animate-[floatIn_0.6s_ease-out_0.6s_forwards] md:mt-6">
            <img src="https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&q=80" alt="Chocolate box packaging" className="w-full h-56 object-cover group-hover:scale-110 transition duration-500" />
            <div className="p-4 bg-white">
              <p className="font-semibold text-gray-900">Chocolate Box Design</p>
              <p className="text-sm text-gray-500">Luxury foil finish</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-[1700px] mx-auto px-8 md:px-16 py-20">
        <div className="bg-gray-50 rounded-3xl px-8 md:px-16 py-16">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-gray-900 mb-4">Everything in One Place</h2>
          <p className="text-center text-gray-500 mb-12 text-lg md:text-xl">From AI design to print-ready files — no other tool needed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80" alt="AI Design Generation" className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="text-gray-900 font-semibold text-base mb-2">AI Design Generation</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Describe your product. Get designs in seconds.</p>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&q=80" alt="Image Upload" className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="text-gray-900 font-semibold text-base mb-2">Image Upload & Edit</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Upload your logo — AI blends it perfectly.</p>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&q=80" alt="Print Ready Export" className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="text-gray-900 font-semibold text-base mb-2">Print-Ready Export</h3>
                <p className="text-gray-500 text-sm leading-relaxed">CMYK, 300 DPI, bleed-ready PDF files.</p>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1635405074683-96d6921a2a68?w=400&q=80" alt="3D Mockup" className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="text-gray-900 font-semibold text-base mb-2">3D Mockup Preview</h3>
                <p className="text-gray-500 text-sm leading-relaxed">See packaging in realistic 3D before printing.</p>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80" alt="Real Time Editor" className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="text-gray-900 font-semibold text-base mb-2">Real-Time Editor</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Change colors, fonts, logos instantly.</p>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80" alt="Direct to Printer" className="w-full h-40 object-cover" />
              <div className="p-5">
                <h3 className="text-gray-900 font-semibold text-base mb-2">Direct to Printer</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Design to doorstep — all in one platform.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-violet-600 to-pink-500 py-20 text-center w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Start Designing for Free</h2>
        <p className="text-violet-100 text-lg md:text-xl mb-8">No credit card required. 3 free designs every month.</p>
        <button className="bg-white text-violet-600 px-10 py-4 rounded-full text-base font-bold hover:bg-violet-50 shadow-lg">
          Create Your First Design →
        </button>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm border-t border-gray-100 w-full">
        © 2026 BrandPack AI. All rights reserved.
      </footer>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatIn {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}