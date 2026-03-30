// import React from "react";
// import { Link, Outlet, useLocation } from "react-router-dom";

// const Services = () => {
//   const location = useLocation();

//   return (
//     <div>
//  {location.pathname === "/services" && (
//   <>
//     <h1 className="text-6xl text-blue-600 m-10 flex justify-center items-center">
//       Services page
//     </h1>

//     <div className="flex justify-evenly items-center min-h-screen">
//       <Link to="men">
//         <button className="px-3 py-2 m-2 border rounded-xl text-white bg-blue-400">
//           Men
//         </button>
//       </Link>

//       <Link to="women">
//         <button className="px-3 py-2 m-2 border rounded-xl text-white bg-blue-400">
//           Women
//         </button>
//       </Link>
//     </div>

//   </>
// )}


//       <Outlet />
//     </div>
//   );
// };

// export default Services;
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

const Services = () => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-16 px-6">

      {location.pathname === "/services" && (
        <>
          {/* Heading */}
          <h1 className="text-5xl font-bold text-center text-blue-600 mb-12">
            Explore Our Destinations
          </h1>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

            {/* Paris */}
            <Link to="paris">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">

                <div className="overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
                    alt="Paris"
                    className="h-60 w-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6 text-center">
                  <h2 className="text-2xl font-semibold text-blue-500 mb-3">
                    Paris
                  </h2>
                  <p className="text-gray-600">
                    Experience the city of love and the beautiful Eiffel Tower.
                  </p>
                  <button className="mt-5 px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
                    View Details
                  </button>
                </div>

              </div>
            </Link>

            {/* Dubai */}
            <Link to="dubai">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">

                <div className="overflow-hidden">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1661943659036-aa040d92ee64?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZHViYWl8ZW58MHx8MHx8fDA%3D"
                    alt="Dubai"
                    className="h-60 w-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6 text-center">
                  <h2 className="text-2xl font-semibold text-blue-500 mb-3">
                    Dubai
                  </h2>
                  <p className="text-gray-600">
                    Discover luxury shopping, desert safari, and skyscrapers.
                  </p>
                  <button className="mt-5 px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
                    View Details
                  </button>
                </div>

              </div>
            </Link>
 
            {/* Goa */}
            <Link to="goa">
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 hover:-translate-y-2">

                <div className="overflow-hidden">
                  <img
                    src="https://media.istockphoto.com/id/535168027/photo/india-goa-palolem-beach.webp?a=1&b=1&s=612x612&w=0&k=20&c=C0XaAWEkus7pLTGKZOy75Mu0P4VoVorNAWsxY5faLMA="
                    alt="Goa"
                    className="h-60 w-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6 text-center">
                  <h2 className="text-2xl font-semibold text-blue-500 mb-3">
                    Goa
                  </h2>
                  <p className="text-gray-600">
                    Relax on beautiful beaches and enjoy vibrant nightlife.
                  </p>
                  <button className="mt-5 px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition">
                    View Details
                  </button>
                </div>

              </div>
            </Link>

          </div>
        </>
      )}

      {/* Nested route content */}
      <div className="mt-12">
        <Outlet />
      </div>
    </div>
  );
};

export default Services;