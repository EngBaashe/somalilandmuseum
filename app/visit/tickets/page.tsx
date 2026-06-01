import { FiDollarSign, FiCreditCard, FiInfo, FiUsers, FiAward } from "react-icons/fi";

export const metadata = {
  title: "Tickets & Admission | Somaliland National Museum",
  description: "Ticket prices, discounts, and booking information for the Somaliland National Museum.",
};

const ticketPrices = [
  { type: "Adults", price: "$5.00" },
  { type: "Students (with ID)", price: "$2.00" },
  { type: "Children (under 12)", price: "Free" },
  { type: "Seniors (65+)", price: "$3.00" },
  { type: "Groups (10+ people)", price: "$4.00 per person" },
];

const discountInfo = [
  "Free admission for members, veterans, and ICOM cardholders",
  "School groups: free with prior reservation",
  "Family discount: 2 adults + 2 children – $12.00"
];

export default function TicketsPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-700 text-white py-12 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Tickets & Admission</h1>
            <div className="w-16 h-0.5 bg-red-400 mx-auto mb-4" />
            <p className="text-green-50">Affordable access to Somaliland's cultural heritage</p>
          </div>
        </div>
      </section>

      <div className="container-custom py-10 md:py-12">
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Price table card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100">
              <div className="flex items-center gap-3">
                <FiDollarSign className="text-red-500 text-2xl" />
                <h2 className="text-xl font-serif font-semibold text-green-800">Admission Fees</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {ticketPrices.map((ticket) => (
                  <div key={ticket.type} className="flex justify-between items-center border-b border-gray-100 pb-2">
                    <span className="font-medium text-gray-800">{ticket.type}</span>
                    <span className="font-bold text-green-700">{ticket.price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-3 bg-blue-50 rounded-lg flex items-start gap-2 text-sm">
                <FiInfo className="text-blue-600 mt-0.5 flex-shrink-0" />
                <p className="text-blue-800">Discounted rates for residents with valid ID (20% off).</p>
              </div>
            </div>
          </div>

          {/* Booking & payment card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100">
              <div className="flex items-center gap-3">
                <FiCreditCard className="text-red-500 text-2xl" />
                <h2 className="text-xl font-serif font-semibold text-green-800">Booking & Payment</h2>
              </div>
            </div>
            <div className="p-6 space-y-4 text-gray-600 text-sm">
              <p>Tickets can be purchased at the museum entrance. We accept cash (Somaliland Shilling or US Dollars) and credit cards (Visa, Mastercard).</p>
              <p><strong>Group bookings:</strong> For groups of 10 or more, contact us at <a href="mailto:groups@somalilandmuseum.org" className="text-red-600 hover:underline">groups@somalilandmuseum.org</a> for discounts.</p>
              <p><strong>School groups:</strong> Free entry with prior reservation. Contact our education department.</p>
              <p><strong>Online tickets:</strong> Coming soon – pay online and skip the line.</p>
            </div>
            <div className="px-6 pb-6">
              <div className="p-3 bg-green-50 rounded-lg flex items-start gap-2 text-sm">
                <FiAward className="text-green-700 mt-0.5 flex-shrink-0" />
                <p className="text-green-800">Museum members enjoy unlimited free entry, exclusive previews, and shop discounts. <a href="/membership" className="underline font-medium">Join today</a></p>
              </div>
            </div>
          </div>
        </div>

        {/* Discounts quick summary bar */}
        <div className="mt-10 max-w-5xl mx-auto">
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
            <div className="flex flex-wrap items-center justify-center gap-5 text-center">
              <div className="flex items-center gap-2">
                <FiUsers className="text-green-700" />
                <span className="text-sm text-gray-700">Family discount available</span>
              </div>
              <div className="w-px h-6 bg-gray-300 hidden sm:block" />
              <div className="flex items-center gap-2">
                <FiAward className="text-green-700" />
                <span className="text-sm text-gray-700">Veterans & ICOM free</span>
              </div>
              <div className="w-px h-6 bg-gray-300 hidden sm:block" />
              <div className="flex items-center gap-2">
                <FiDollarSign className="text-green-700" />
                <span className="text-sm text-gray-700">Resident discount 20%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}