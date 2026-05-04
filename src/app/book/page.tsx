"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function BookingPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    brand: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, email, phone, brand, address } = formData;
    
    // Format the WhatsApp message
    const message = `Hello Mobile Fixed! I would like to book a repair.\n\n` +
      `*Details:* \n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Brand: ${brand}\n` +
      `Address: ${address}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/918700727010?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <main className="min-h-screen bg-[#f8f9ff]">
      <Navbar />
      
      <div className="py-12 sm:py-20">
        <Container>
          <div className="max-w-2xl mx-auto">
            {/* Back Button */}
            <button 
              onClick={() => router.back()}
              className="group mb-8 flex items-center gap-2 text-slate-500 hover:text-[#5c51d6] font-bold transition-colors"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 group-hover:border-[#5c51d6]/20 group-hover:bg-[#5c51d6]/5 transition-all">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2.5">
                  <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              Go Back
            </button>

            <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl shadow-indigo-500/5 border border-slate-100">
              <div className="text-center mb-10">
                <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4 tracking-tight">
                  Book Your Repair
                </h1>
                <p className="text-slate-600 font-medium">
                  Fill in your details and our team will contact you via WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-slate-700 ml-1">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#5c51d6] focus:ring-4 focus:ring-[#5c51d6]/10 transition-all outline-none font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#5c51d6] focus:ring-4 focus:ring-[#5c51d6]/10 transition-all outline-none font-medium"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-slate-700 ml-1">
                      Phone Number
                    </label>
                    <input
                      required
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#5c51d6] focus:ring-4 focus:ring-[#5c51d6]/10 transition-all outline-none font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="brand" className="text-sm font-bold text-slate-700 ml-1">
                    Device Brand Name
                  </label>
                  <input
                    required
                    type="text"
                    id="brand"
                    name="brand"
                    placeholder="e.g. iPhone 13, Samsung S22"
                    value={formData.brand}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#5c51d6] focus:ring-4 focus:ring-[#5c51d6]/10 transition-all outline-none font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="address" className="text-sm font-bold text-slate-700 ml-1">
                    Full Address
                  </label>
                  <textarea
                    required
                    id="address"
                    name="address"
                    rows={3}
                    placeholder="Street, Building, City, Pincode"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#5c51d6] focus:ring-4 focus:ring-[#5c51d6]/10 transition-all outline-none font-medium resize-none"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    className="w-full py-6 rounded-2xl bg-[#5c51d6] hover:bg-[#5c51d6]/90 text-white font-black text-lg shadow-xl shadow-indigo-200 transition-all active:scale-[0.98]"
                  >
                    Complete Booking
                  </Button>
                </div>
                
                <p className="text-center text-xs text-slate-400 font-medium px-4">
                  By clicking complete, you will be redirected to WhatsApp to send your details to our team.
                </p>
              </form>
            </div>
          </div>
        </Container>
      </div>

      <Footer />
    </main>
  );
}
