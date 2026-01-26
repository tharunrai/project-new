'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    contact: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', contact: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white py-24">
      <div className="max-w-[1252px] mx-auto px-8">
        <h1 className="text-center text-[60px] font-['Outfit'] font-semibold mb-16">
          <span className="font-bold text-[#0a54a5]">REACH OUT</span> TO THE TEAM
        </h1>

        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-white border-2 border-black rounded-[20px] p-12">
            <div className="mb-6">
              <label className="block text-[15px] font-['Outfit'] font-medium text-[#0a54a5] mb-2">
                NAME
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0a54a5]"
              />
            </div>

            <div className="mb-6">
              <label className="block text-[15px] font-['Outfit'] font-medium text-[#0a54a5] mb-2">
                EMAIL
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0a54a5]"
              />
            </div>

            <div className="mb-6">
              <label className="block text-[15px] font-['Outfit'] font-medium text-[#0a54a5] mb-2">
                CONTACT NUMBER
              </label>
              <input
                type="tel"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full border border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0a54a5]"
              />
            </div>

            <div className="mb-8">
              <label className="block text-[15px] font-['Outfit'] font-medium text-[#0a54a5] mb-2">
                MESSAGE
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full border border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0a54a5] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0a54a5] border-3 border-[#000035] text-white rounded-full py-4 text-[25px] font-['Outfit'] font-medium hover:bg-[#014a99] transition-colors"
            >
              SUBMIT
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
