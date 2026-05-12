export default function NewArrival() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-4 h-8 bg-red-500 rounded-sm inline-block"></span>
        <span className="text-red-500 text-sm font-semibold">Featured</span>
      </div>
      <h2 className="text-2xl font-bold mb-6">New Arrival</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-auto md:h-96">

        {/* Large left card */}
        <div className="bg-black rounded-md overflow-hidden relative flex items-end p-6">
          <img
            src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500"
            alt="PlayStation 5"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="relative z-10 text-white">
            <h3 className="text-xl font-semibold">PlayStation 5</h3>
            <p className="text-sm text-gray-300 mt-1 mb-3 max-w-xs">
              Black and White version of the PS5 coming out on sale.
            </p>
            <a href="#" className="text-sm underline underline-offset-2 hover:opacity-80">Shop Now</a>
          </div>
        </div>

        {/* Right column — 3 cards */}
        <div className="grid grid-rows-2 gap-4">

          {/* Top: Women's */}
          <div className="bg-black rounded-md overflow-hidden relative flex items-end p-6">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
              alt="Women's Collections"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div className="relative z-10 text-white">
              <h3 className="text-lg font-semibold">Women's Collections</h3>
              <p className="text-xs text-gray-300 mt-1 mb-2">Featured woman collections that give you another vibe.</p>
              <a href="#" className="text-sm underline underline-offset-2">Shop Now</a>
            </div>
          </div>

          {/* Bottom: Speakers + Perfume */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-black rounded-md overflow-hidden relative flex items-end p-4">
              <img
                src="https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300"
                alt="Speakers"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="relative z-10 text-white">
                <h3 className="text-sm font-semibold">Speakers</h3>
                <p className="text-xs text-gray-400 mb-1">Amazon wireless speakers</p>
                <a href="#" className="text-xs underline">Shop Now</a>
              </div>
            </div>
            <div className="bg-black rounded-md overflow-hidden relative flex items-end p-4">
              <img
                src="https://images.unsplash.com/photo-1541643600914-78b084683702?w=300"
                alt="Perfume"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="relative z-10 text-white">
                <h3 className="text-sm font-semibold">Perfume</h3>
                <p className="text-xs text-gray-400 mb-1">GUCCI INTENSE OUD EDP</p>
                <a href="#" className="text-xs underline">Shop Now</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}