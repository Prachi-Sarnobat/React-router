import React from "react";
import { Globe, Wallet, Headphones,MapPin, CalendarDays, Users } from "lucide-react";
const Home = () => {
  return (
    <div className="bg-white">
<section className="relative pt-20 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 md:px-16 lg:px-24 bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden">
  
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

    {/* LEFT CONTENT */}
    <div>
      <span className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
        Luxury Travel Experience
      </span>

      <h1 className="ext-3xl sm:text-4xl md:text-6xl font-extrabold mt-6 leading-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Explore The World <br /> In Style
      </h1>

      <p className="text-gray-600 mt-6 text-lg max-w-xl">
        Discover breathtaking destinations, curated premium packages, and
        unforgettable experiences designed just for you.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8">
        <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-xl hover:scale-105 transition duration-300">
          Start Journey
        </button>

        <button className="px-8 py-3 border border-gray-300 rounded-full font-semibold hover:bg-gray-100 transition">
          View Packages
        </button>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="relative">
      <img
        src="https://images.unsplash.com/photo-1523906834658-6e24ef2386f9"
        alt="Travel"
        className="rounded-3xl shadow-2xl w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover hover:scale-105 transition duration-500"
      />

      {/* Floating badge */}
      <div className="absolute -bottom-6 -left-6 bg-white shadow-xl px-6 py-4 rounded-2xl">
        <p className="text-sm font-semibold text-gray-600">
          50+ Destinations
        </p>
      </div>
    </div>
  </div>
</section>


      {/* SEARCH / BOOKING FORM */}

<section className="relative -mt-10 px-6 md:px-16 lg:px-24">
  <div className="bg-white/80 backdrop-blur-lg border border-white/40 
                  rounded-3xl shadow-2xl p-6 md:p-8">

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-center">
      {/* Destination */}
      <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-white">
        <MapPin className="text-blue-500" size={20} />
        <input
          type="text"
          placeholder="Where to?"
          className="w-full outline-none text-sm"
        />
      </div>

      {/* Date */}
      <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-white">
        <CalendarDays className="text-blue-500" size={20} />
        <input
          type="date"
          className="w-full outline-none text-sm"
        />
      </div>

      {/* Guests */}
      <div className="flex items-center gap-3 border rounded-xl px-4 py-3 bg-white">
        <Users className="text-blue-500" size={20} />
        <input
          type="number"
          placeholder="Guests"
          className="w-full outline-none text-sm"
        />
      </div>

      {/* Button */}
      <button className="h-full bg-blue-500 text-white rounded-xl font-semibold 
                         hover:bg-blue-600 transition shadow-lg">
        Search Trips
      </button>

    </div>
  </div>
</section>

      {/* TOP DESTINATIONS */}
      <section className="py-20 px-6 md:px-16 lg:px-24 bg-gray-50">
  <h2 className="text-3xl font-bold text-center mb-12">
    Top Destinations
  </h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {[
      {
        img: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
        title: "Bali, Indonesia",
        tag: "Beach Paradise",
      },
      {
        img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        title: "Swiss Alps",
        tag: "Mountain Escape",
      },
      {
        img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800",
        title: "Paris, France",
        tag: "Romantic City",
      },
      {
        img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFsZGl2ZXN8ZW58MHx8MHx8fDA%3D",
        title: "Maldives",
        tag: "Luxury Islands",
      },
      {
img: "https://plus.unsplash.com/premium_photo-1661919068698-40e7b78f196a?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHViYWklMjB1YWV8ZW58MHx8MHx8fDA%3D",
        title: "Dubai, UAE",
        tag: "City of Luxury",
      },
      {
        img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
        title: "Rome, Italy",
        tag: "Historic Wonders",
      },
      {
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
        title: "Santorini, Greece",
        tag: "Sunset Views",
      },
      {
        img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dG9reW8lMjBqYXBhbnxlbnwwfHwwfHx8MA%3D%3D",
        title: "Tokyo, Japan",
        tag: "Modern Culture",
      },
    ].map((place, i) => (
      <div
        key={i}
        className="group relative rounded-2xl overflow-hidden shadow-lg"
      >
        <img
          src={place.img}
          className="w-full h-52 sm:h-60 md:h-64 object-cover  group-hover:scale-110 transition duration-500"
          loading="lazy"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Text */}
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="font-semibold text-lg">{place.title}</h3>
          <p className="text-sm text-gray-200">{place.tag}</p>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* WHY US */}
  
<section className="py-16 md:py-20 px-4 sm:px-6 md:px-10 bg-white">
  <h2 className="text-3xl font-bold text-center mb-12">
    Why Travel With Us
  </h2>

  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

    {/* Card 1 */}
    <div className="p-8 rounded-2xl shadow-lg hover:shadow-xl transition bg-gray-50 text-center">
      <div className="flex justify-center mb-4">
        <Globe size={42} className="text-blue-500" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Best Destinations</h3>
      <p className="text-gray-600 text-sm">
        Hand-picked locations for unforgettable experiences.
      </p>
    </div>

    {/* Card 2 */}
    <div className="p-8 rounded-2xl shadow-lg hover:shadow-xl transition bg-gray-50 text-center">
      <div className="flex justify-center mb-4">
        <Wallet size={42} className="text-green-500" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Affordable Packages</h3>
      <p className="text-gray-600 text-sm">
        Premium trips designed to fit your budget.
      </p>
    </div>

    {/* Card 3 */}
    <div className="p-8 rounded-2xl shadow-lg hover:shadow-xl transition bg-gray-50 text-center">
      <div className="flex justify-center mb-4">
        <Headphones size={42} className="text-purple-500" />
      </div>
      <h3 className="text-lg font-semibold mb-2">24/7 Support</h3>
      <p className="text-gray-600 text-sm">
        Assistance anytime, anywhere during your journey.
      </p>
    </div>

  </div>
</section>

      {/* MAP + CTA (NOT BORING) */}
<section className="px-4 sm:px-6 md:px-16 lg:px-24 py-16 md:py-20">        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Explore Destinations Worldwide
            </h2>
            <p className="text-gray-600 mb-6">
              Choose destinations across the globe with verified locations and
              easy travel planning.
            </p>
            <button className="px-6 py-3 bg-blue-500 text-white rounded-full">
              View On Map
            </button>
          </div>

<div className="h-[250px] sm:h-[300px] md:h-[350px] rounded-2xl overflow-hidden shadow-lg">            <iframe
              title="map"
              src="https://www.google.com/maps?q=world&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
