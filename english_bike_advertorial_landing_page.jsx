export default function BikeAdvertorialPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen font-sans">
      {/* Hero Section */}
      <section className="bg-black text-white py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-widest text-sm text-gray-400 mb-4">
              Trending E-Bike Story
            </p>
            <h1 className="text-5xl font-bold leading-tight mb-6">
              Why Thousands of Riders Are Switching to Smart E-Bikes in 2026
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Discover the lightweight electric bicycle designed for city rides,
              long-distance comfort, and powerful performance.
            </p>
            <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-transform">
              Shop Now
            </button>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1511994298241-608e28f14fde?q=80&w=1200&auto=format&fit=crop"
              alt="Modern electric bike"
              className="rounded-3xl shadow-2xl w-full h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">
            The Urban Mobility Revolution
          </h2>

          <p className="text-lg leading-8 text-gray-700 mb-6">
            Traffic is getting worse, fuel prices keep increasing, and people are
            searching for smarter transportation alternatives. That’s why electric
            bicycles are becoming one of the fastest-growing mobility trends around
            the world.
          </p>

          <p className="text-lg leading-8 text-gray-700 mb-6">
            The newest generation of e-bikes combines powerful motors, long battery
            life, lightweight aluminum frames, and stylish design. Riders can travel
            farther with less effort while enjoying a smoother and healthier commute.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-2xl font-bold mb-2">80km Range</h3>
              <p className="text-gray-600">
                Extended battery performance for daily commuting and weekend rides.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-2xl font-bold mb-2">Fast Charging</h3>
              <p className="text-gray-600">
                Fully recharge your bike in just a few hours.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-2xl font-bold mb-2">Smart Display</h3>
              <p className="text-gray-600">
                Monitor speed, battery level, and distance in real time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Banner */}
      <section className="py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?q=80&w=1400&auto=format&fit=crop"
            alt="Bike riding"
            className="rounded-3xl shadow-xl w-full h-[500px] object-cover"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">
            What Customers Are Saying
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <p className="text-gray-700 mb-4 italic">
                “I replaced my car for city commuting. It’s faster, cheaper, and way
                more fun.”
              </p>
              <h4 className="font-bold">Michael R.</h4>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <p className="text-gray-700 mb-4 italic">
                “The battery lasts all week for my work commute. Incredible value.”
              </p>
              <h4 className="font-bold">Sarah T.</h4>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <p className="text-gray-700 mb-4 italic">
                “Comfortable, modern, and very powerful uphill. Highly recommended.”
              </p>
              <h4 className="font-bold">Daniel K.</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Upgrade Your Ride?
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            Join thousands of riders already experiencing the future of urban
            transportation.
          </p>

          <button className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-bold shadow-xl hover:scale-105 transition-transform">
            Get Yours Today
          </button>
        </div>
      </section>
    </div>
  );
}
