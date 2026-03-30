// import React from "react";
// import { useParams } from "react-router-dom";

// const ServiceDetails = () => {
//   const { destination } = useParams();

//   return (
//     <div className="p-20 text-center">
//       <h1 className="text-5xl font-bold text-blue-600 mb-6">
//         {destination.toUpperCase()} Trip
//       </h1>

//       <p className="text-gray-600 text-lg max-w-2xl mx-auto">
//         Explore the beautiful destination of {destination}.
//         Enjoy amazing experiences, guided tours, and unforgettable memories.
//       </p>
//     </div>
//   );
// };

// export default ServiceDetails;
import React from 'react'
import { useParams } from 'react-router-dom'

const ServicesDetails = () => {
  const link=useParams()
  return (
    <div>
      <h2 className='text-4xl min-h-screen flex justify-center items-center text-green-500'>{link.servicesID}Women pages</h2>
    </div>
  )
}

export default ServicesDetails