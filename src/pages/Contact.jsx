import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="pt-28 pb-20 px-6 md:px-16 lg:px-24 bg-gradient-to-r from-blue-50 to-purple-50 text-center">
        <h1 className="text-5xl font-extrabold mb-6">
          Contact <span className="text-blue-500">Us</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Have questions about your next trip? We're here to help you plan the
          perfect journey.
        </p>
      </section>

      {/* CONTACT INFO */}
      <section className="py-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

          {[
            {
              icon: Mail,
              title: "Email Us",
              info: "support@travels.com",
            },
            {
              icon: Phone,
              title: "Call Us",
              info: "+91 7899 7936 67",
            },
            {
              icon: MapPin,
              title: "Visit Us",
              info: "Mumbai, India",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-gray-50 p-10 rounded-3xl shadow-md hover:shadow-xl transition"
            >
              <item.icon className="mx-auto mb-4 text-blue-500" size={36} />
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600">{item.info}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="pb-24 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto bg-gray-50 p-12 rounded-3xl shadow-lg">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Send Us a Message
          </h2>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <input
              type="text"
              placeholder="Subject"
              className="p-4 rounded-xl border md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="p-4 rounded-xl border md:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            ></textarea>

            <button
              type="submit"
              className="md:col-span-2 bg-blue-500 text-white py-4 rounded-xl font-semibold hover:bg-blue-600 transition"
            >
              Send Message
            </button>

          </form>
        </div>
      </section>

    </div>
  );
};

export default Contact;
