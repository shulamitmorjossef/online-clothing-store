import React from "react";

const ContactPage: React.FC = () => {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Contact Us</h1>
      <form className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow">
        <input type="text" placeholder="Your Name" className="border p-2 w-full mb-4 rounded" />
        <input type="email" placeholder="Your Email" className="border p-2 w-full mb-4 rounded" />
        <textarea placeholder="Message" className="border p-2 w-full mb-4 rounded h-32" />
        <button type="submit" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">
          Send
        </button>
      </form>
    </main>
  );
};

export default ContactPage;
