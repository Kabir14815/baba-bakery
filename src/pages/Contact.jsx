import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-black selection:bg-blue-100">
      <Navbar cartItemCount={0} setIsCartOpen={() => {}} menuOpen={false} setMenuOpen={() => {}} />
      
      <div className="pt-32 pb-20 px-6 container mx-auto">
        <h1 className="text-5xl font-black mb-8 tracking-tighter">CONTACT US</h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-lg text-gray-600 mb-8">
              We'd love to hear from you! Whether you have a question about our products, feedback on your experience, 
              or just want to say hello, feel free to reach out.
            </p>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-xl">Address</h3>
                <p className="text-gray-600">123 Dairy Farm Road, Green Valley, India</p>
              </div>
              <div>
                <h3 className="font-bold text-xl">Email</h3>
                <p className="text-gray-600">hello@jasandmey.com</p>
              </div>
              <div>
                <h3 className="font-bold text-xl">Phone</h3>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition" />
            <input type="email" placeholder="Your Email" className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition" />
            <textarea placeholder="Your Message" rows="5" className="w-full p-4 border border-gray-200 rounded-xl focus:outline-none focus:border-black transition"></textarea>
            <button className="bg-black text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-blue-600 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
