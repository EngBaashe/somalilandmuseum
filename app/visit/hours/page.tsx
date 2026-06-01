import { FiClock, FiInfo, FiCalendar, FiAlertCircle } from "react-icons/fi";

export const metadata = {
  title: "Opening Hours | Somaliland National Museum",
  description: "Plan your visit with our opening hours. Find the best time to explore the museum.",
};

const hoursData = [
  { day: "Tuesday – Saturday", hours: "9:00 AM – 5:00 PM", note: "Last entry 4:30 PM" },
  { day: "Sunday", hours: "12:00 PM – 5:00 PM", note: "Last entry 4:30 PM" },
  { day: "Monday", hours: "Closed", note: "Except public holidays" },
];

const specialHours = [
  { date: "Public Holidays", hours: "10:00 AM – 4:00 PM" },
  { date: "Eid al-Fitr & Eid al-Adha", hours: "Closed" },
];

export default function HoursPage() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section with Background Image */}
      <section className="relative bg-gradient-to-r from-green-800 to-green-700 text-white py-12 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/heroimage.jpg')" }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Opening Hours</h1>
            <div className="w-16 h-0.5 bg-red-400 mx-auto mb-4" />
            <p className="text-green-50">Plan your visit to the Somaliland National Museum</p>
          </div>
        </div>
      </section>

      <div className="container-custom py-10 md:py-12">
        <div className="max-w-3xl mx-auto">
          {/* Regular hours card */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100">
              <div className="flex items-center gap-3">
                <FiClock className="text-red-500 text-2xl" />
                <h2 className="text-xl font-serif font-semibold text-green-800">Regular Museum Hours</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {hoursData.map((item, idx) => (
                  <div key={idx} className="flex flex-wrap justify-between items-start border-b border-gray-100 pb-3 last:border-0">
                    <div>
                      <span className="font-semibold text-gray-800">{item.day}</span>
                      {item.note && <p className="text-xs text-gray-400 mt-0.5">{item.note}</p>}
                    </div>
                    <span className={`font-medium ${item.day === "Monday" ? "text-red-500" : "text-gray-700"}`}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-3 bg-green-50 rounded-lg flex items-start gap-2 text-sm">
                <FiInfo className="text-green-700 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-green-800">Last admission 30 minutes before closing. Guided tours available at 10 AM, 12 PM, and 2 PM daily.</p>
              </div>
            </div>
          </div>

          {/* Special hours */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden mb-8">
            <div className="bg-green-50 px-6 py-4 border-b border-green-100">
              <div className="flex items-center gap-3">
                <FiCalendar className="text-red-500 text-2xl" />
                <h2 className="text-xl font-serif font-semibold text-green-800">Special Hours & Closures</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {specialHours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-gray-100 pb-2 last:border-0">
                    <span className="font-medium text-gray-800">{item.date}</span>
                    <span className="text-gray-600">{item.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 p-3 bg-red-50 rounded-lg flex items-start gap-2 text-sm">
                <FiAlertCircle className="text-red-600 mt-0.5 flex-shrink-0" size={16} />
                <p className="text-red-700">The museum may close unexpectedly due to national events. Please check our social media or call ahead.</p>
              </div>
            </div>
          </div>

          {/* Quick info bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Best time to visit</p>
              <p className="text-sm font-semibold text-green-800">Tuesday–Thursday, 10 AM – 2 PM</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Peak hours</p>
              <p className="text-sm font-semibold text-green-800">Weekends & public holidays</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Average visit duration</p>
              <p className="text-sm font-semibold text-green-800">1.5 – 2 hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}