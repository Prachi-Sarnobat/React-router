// import React from "react";
import { Globe, ShieldCheck, Star, Users } from "lucide-react";

// const About = () => {
//   return (
//     <div className="bg-white">

//       {/* HERO */}
//       <section className="pt-32 pb-24 px-6 md:px-16 lg:px-24 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50">
//         <div className="max-w-5xl mx-auto text-center">
//           <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
//             Discover the World with{" "}
//             <span className="text-blue-500">Travels</span>
//           </h1>
//           <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//             We design unforgettable travel experiences that combine comfort,
//             safety, and adventure — making every journey special.
//           </p>
//         </div>
//       </section>

//       {/* WHO WE ARE */}
//    {/* WHO WE ARE */}
// <section className="py-20 px-6 md:px-16 lg:px-24">
//   <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

//     {/* TEXT SIDE */}
//     <div>
//       <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
//       <p className="text-gray-600 mb-5 text-lg leading-relaxed">
//         Travels is a modern travel agency committed to delivering
//         unforgettable journeys across the globe. From luxury holidays
//         to budget-friendly adventures, we design experiences tailored
//         to every traveler.
//       </p>
//       <p className="text-gray-600 text-lg leading-relaxed">
//         Our goal is simple — to make travel effortless, exciting,
//         and completely stress-free.
//       </p>
//     </div>

//     {/* IMAGE SIDE */}
//     <div>
//       <img
//         src="https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
//         alt="Travel experience"
//         className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
//       />
//     </div>

//   </div>
// </section>


//       {/* STATS */}
//       <section className="bg-gray-50 py-24 px-6 md:px-16 lg:px-24">
//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
//           {[
//             { icon: Globe, value: "50+", label: "Destinations" },
//             { icon: Users, value: "10K+", label: "Happy Travelers" },
//             { icon: Star, value: "4.8", label: "Average Rating" },
//             { icon: ShieldCheck, value: "100%", label: "Trusted Service" },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition duration-300"
//             >
//               <item.icon className="mx-auto mb-5 text-blue-500" size={40} />
//               <h3 className="text-3xl font-bold">{item.value}</h3>
//               <p className="text-gray-500 mt-2">{item.label}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* WHY CHOOSE US */}
//       <section className="py-24 px-6 md:px-16 lg:px-24">
//         <h2 className="text-4xl font-bold text-center mb-14">
//           Why Choose Us
//         </h2>

//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
//           {[
//             {
//               title: "Expert Travel Planning",
//               desc: "Our travel experts carefully plan every detail to ensure smooth and enjoyable trips."
//             },
//             {
//               title: "Affordable Pricing",
//               desc: "We provide the best travel experiences at competitive and transparent prices."
//             },
//             {
//               title: "24/7 Customer Support",
//               desc: "Our team is always available to assist you anytime, anywhere."
//             },
//           ].map((item, i) => (
//             <div
//               key={i}
//               className="bg-gray-50 p-10 rounded-3xl shadow-md text-center hover:-translate-y-3 hover:shadow-xl transition duration-300"
//             >
//               <h3 className="font-semibold text-xl mb-4">{item.title}</h3>
//               <p className="text-gray-600">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="bg-gradient-to-r from-blue-500 to-purple-500 py-24 px-6 md:px-16 lg:px-24 text-center text-white">
//         <h2 className="text-4xl font-bold mb-6">
//           Ready to Explore the World?
//         </h2>
//         <p className="mb-10 text-lg">
//           Let us plan your next unforgettable adventure.
//         </p>
//         <button className="px-10 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:scale-105 hover:bg-gray-100 transition duration-300">
//           Contact Us
//         </button>
//       </section>

//     </div>
//   );
// };

// export default About;
import React from 'react'

const About = () => {
  return (
    <div className='bg-white'>
      {/* {hero section} */}

      <section className='pt-32 pb-24 px-6 md:px-16 lg:px-24 bg-gradient-to-r from-blue-100 via-purple-50 to-pink-100'>
        <div className='max-w-5xl mx-auto  text-center'>
          <h1 className='text-5xl md:6xl mb-6 font-extrabold leading-tight'>
            Discover World With {" "}
            <span className='text-5xl text-blue-500'>Travels</span>
            </h1>
            <p className='text-gray-600 text-lg max-w-2xl mx-auto'> We design unforgettable travel experiences that combine comfort,
           safety, and adventure — making every journey special.</p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-16 lg:px-24">
   <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

     {/* TEXT SIDE */}
     <div>
       <h2 className="text-4xl font-bold mb-6">Who We Are</h2>
       <p className="text-gray-600 mb-5 text-lg leading-relaxed">
         Travels is a modern travel agency committed to delivering
         unforgettable journeys across the globe. From luxury holidays
         to budget-friendly adventures, we design experiences tailored
         to every traveler.
       </p>
       <p className="text-gray-600 text-lg leading-relaxed">
         Our goal is simple — to make travel effortless, exciting,
         and completely stress-free.
       </p>
     </div>

     {/* IMAGE SIDE */}
     <div>
       <img
        src="https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1031&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Travel experience"
        className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
      />
    </div>

  </div>
</section>
    <section className='bg-gray py-24 px-6 md:px-16 lg:px-24'>
       <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
          {[
            { icon: Globe, value: "50+", label: "Destinations" },
            { icon: Users, value: "10K+", label: "Happy Travelers" },
            { icon: Star, value: "4.8", label: "Average Rating" },
            { icon: ShieldCheck, value: "100%", label: "Trusted Service" },
          ].map((item, i) => (
            <div
              key={i}
              className='bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transation duration-300'
            >
              <item.icon className="mx-auto text-blue-500 mb-5" size={40} />
              <h3 className="text-3xl font-bold">{item.value}</h3>
              <p className="text-gray-600 mt-2">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

    <section className="bg-gradient-to-r from-blue-500 to-purple-500 py-24 px-6 md:px-16 lg:px-24 text-center text-white">
         <h2 className="text-4xl font-bold mb-6">
           Ready to Explore the World?
         </h2>
         <p className="mb-10 text-lg">
           Let us plan your next unforgettable adventure.
         </p>
         <button className="px-10 py-4 bg-white text-blue-600 rounded-full font-semibold text-lg hover:scale-105 hover:bg-gray-100 transition duration-300">
           Contact Us
         </button>
       </section>
  
    </div>
  )
}

export default About