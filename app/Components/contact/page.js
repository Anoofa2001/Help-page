"use client";
import { FaMapMarkerAlt, FaPhoneAlt, FaFax, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="min-h-screen bg-blue-600 py-12 px-18">

      {/* Top-side Contact Info */}
      <div className="grid md:grid-cols-4 gap-6 mb-12">
        {/* Office */}
        <div className="bg-white p-6 shadow-md flex flex-col items-center">
          <FaMapMarkerAlt className="text-3xl mb-3  text-blue-600" />
          <h3 className="font-bold">OUR MAIN OFFICE</h3>
          <p className="text-center text-sm mt-2">
            SoHo 94 Broadway St <br /> New York, NY 1001
          </p>
        </div>
        {/* Phone */}
        <div className="bg-white p-6 shadow-md flex flex-col items-center">
          <FaPhoneAlt className="text-3xl mb-3 text-blue-600" />
          <h3 className="font-bold">PHONE NUMBER</h3>
          <p className="text-sm mt-2 text-center">
            234-9876-5400 <br /> 888-0123-4567 (Toll Free)
          </p>
        </div>
        {/* Fax */}
        <div className="bg-white p-6 shadow-md flex flex-col items-center">
          <FaFax className="text-3xl mb-3 text-blue-600" />
          <h3 className="font-bold">FAX</h3>
          <p className="text-sm mt-2">1-234-567-8900</p>
        </div>
        {/* Email */}
        <div className="bg-white p-6 shadow-md flex flex-col items-center ">
          <FaEnvelope className="text-3xl mb-3 text-blue-600" />
          <h3 className="font-bold">EMAIL</h3>
          <a
            href="mailto:hello@theme.com"
            className="text-sm text-blue-500 hover:underline mt-2"
          >
            hello@theme.com
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid md:grid-cols-2 gap-20">

        {/* Left side - text + socials */}
        <div>
          <h2 className="text-3xl font-bold mb-3 text-white">GET IN TOUCH</h2>
          <p className="italic font-semibold mb-4 text-xl text-white">
            We can ensure reliability, low cost fares and most important, with
            safety and comfort in mind.
          </p>
          <p className="mb-6 text-xl text-white">
            Etiam sit amet convallis erat – class aptent taciti sociosqu ad
            litora torquent per conubia! Maecenas gravida lacus. Lorem etiam sit
            amet convallis erat.
          </p>

          {/* Social icons */}
          <div className="flex space-x-5 text-3xl  text-white">
            <a href="#" className="hover:text-gray-300">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-gray-300">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-gray-300">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-gray-300">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Right side - form */}
        <form className="bg-blue-700 text-white p-6 rounded-lg shadow-md">
          <div className="mb-4">
            <label className="block text-sm ">Email</label>
            <input 
              type="email"
              placeholder="Enter a valid email address"
              className="w-full mt-1 p-2 rounded text-white outline-none "
            />
            <hr className="border-t border-gray-300" />
          </div>
          <div className="mb-4 ">
            <label className="block text-sm  text-white">Name</label>
            <input
              type="text"
              placeholder="Enter your Name"
              className="w-full mt-1 p-2 rounded  text-white outline-none"
            />
             <hr className="border-t border-gray-300" />
          </div>
          <div className="mb-4">
            <label className="block text-sm">Message</label>
            <textarea
              placeholder="Enter your message"
              className="w-full mt-1 p-2 rounded text-white outline-none"
              rows="4"
            ></textarea>
             <hr className="border-t border-gray-300" />
          </div>
          <button
            type="submit"
            className="w-full bg-white text-blue-600 py-2 rounded font-bold hover:bg-green-500 hover:text-white transition-colors"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
}
