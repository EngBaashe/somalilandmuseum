"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { FiX, FiCalendar, FiUser, FiMail, FiPhone, FiTag } from "react-icons/fi";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: 'visit' | 'event';          // 'visit' for museum visit, 'event' for event registration
  eventTitle?: string;               // pre-fill when mode === 'event'
}

const exhibitions = [
  "Journey Through Time: From Prehistory to Independence",
  "Nomadic Heritage: The Spirit of the Somali People",
  "Laas Geel: Ancient Rock Art of Somaliland",
  "Maritime Trade: Connecting the Horn of Africa",
];

const ticketTypes = ["Adult", "Student", "Child", "Senior", "Group (10+)"];

export default function BookingModal({ 
  isOpen, 
  onClose, 
  mode = 'visit',
  eventTitle = ''
}: BookingModalProps) {
  const [formData, setFormData] = useState({
    fullName: "Amina Ahmed",
    email: "amina@example.com",
    phone: "+252 123 456 7890",
    visitDate: "",
    exhibition: exhibitions[0],
    ticketType: "Adult",
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = mode === 'visit' 
      ? "Booking request submitted! (Demo)" 
      : `Registration for "${eventTitle}" submitted! (Demo)`;
    alert(message);
    onClose();
  };

  const modalTitle = mode === 'visit' ? "Book Your Museum Visit" : "Register for Event";
  const subtitle = mode === 'visit' 
    ? "SLNM does not provide online payment services. Ticketing or service fees (if applicable) are handled on‑site or through officially approved offline methods."
    : "Fill in your details to register for this event. You will receive a confirmation email.";

  const exhibitionLabel = mode === 'visit' ? "Selected Exhibition" : "Event";
  const exhibitionValue = mode === 'visit' ? formData.exhibition : eventTitle;

  // Use a portal to render directly in the body, bypassing header transforms
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition z-10"
          aria-label="Close booking modal"
        >
          <FiX size={24} />
        </button>

        <div className="p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-green-800 mb-2">
            {modalTitle}
          </h2>
          <p className="text-sm text-gray-600 bg-amber-50 border-l-4 border-amber-500 p-3 rounded mb-6">
            {subtitle}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left column: form fields */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="visitDate" className="block text-sm font-medium text-gray-700 mb-1">
                    {mode === 'visit' ? 'Visit Date' : 'Date of Attendance'}
                  </label>
                  <div className="relative">
                    <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="date"
                      id="visitDate"
                      name="visitDate"
                      value={formData.visitDate}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">mm/dd/yyyy</p>
                </div>
              </div>

              {/* Right column: exhibition, ticket, and summary */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {exhibitionLabel}
                  </label>
                  {mode === 'visit' ? (
                    <select
                      name="exhibition"
                      value={formData.exhibition}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent bg-white"
                    >
                      {exhibitions.map((ex) => (
                        <option key={ex} value={ex}>{ex}</option>
                      ))}
                    </select>
                  ) : (
                    <div className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-700 font-medium">
                      {eventTitle}
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="ticketType" className="block text-sm font-medium text-gray-700 mb-1">
                    Ticket Type
                  </label>
                  <div className="relative">
                    <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select
                      id="ticketType"
                      name="ticketType"
                      value={formData.ticketType}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green focus:border-transparent bg-white"
                    >
                      {ticketTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Booking Summary */}
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2">Booking Summary</h4>
                  <div className="space-y-1 text-sm text-gray-700">
                    <p><span className="font-medium">Event/Exhibition:</span> {mode === 'visit' ? formData.exhibition : eventTitle}</p>
                    <p><span className="font-medium">Ticket Type:</span> {formData.ticketType}</p>
                    <p><span className="font-medium">Date:</span> {formData.visitDate || "Not selected"}</p>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition shadow-md"
                >
                  {mode === 'visit' ? 'Submit Booking Request' : 'Register Now'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
}