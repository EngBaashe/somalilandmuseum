// app/privacy/page.tsx
export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-4">Privacy Policy</h1>
          <div className="w-20 h-1 bg-red mb-6" />
          <p className="text-gray-600 text-sm mb-8">Last updated: {new Date().toLocaleDateString()}</p>
          
          <div className="prose prose-green max-w-none space-y-6 text-gray-700">
            <p className="text-base leading-relaxed">
              The Somaliland National Museum ("we", "us", "our") is committed to protecting your privacy. 
              This policy explains how we collect, use, and safeguard your personal information when you visit our website or interact with us.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Information We Collect</h2>
            <p className="leading-relaxed">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li className="leading-relaxed">
                <strong>Personal identification information:</strong> Name, email address, phone number, etc. when you fill out forms, subscribe to newsletters, or contact us.
              </li>
              <li className="leading-relaxed">
                <strong>Usage data:</strong> IP address, browser type, pages visited, time spent – collected via cookies and analytics tools.
              </li>
              <li className="leading-relaxed">
                <strong>Donation/transaction data:</strong> If you make a donation or purchase tickets, we collect billing information (processed securely via third-party payment gateways).
              </li>
            </ul>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">How We Use Your Information</h2>
            <p className="leading-relaxed">We use your information to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li className="leading-relaxed">Respond to your inquiries and provide customer support</li>
              <li className="leading-relaxed">Send you newsletters, event updates, and promotional materials (you may opt out at any time)</li>
              <li className="leading-relaxed">Improve our website functionality and user experience</li>
              <li className="leading-relaxed">Process donations and ticket purchases</li>
              <li className="leading-relaxed">Comply with legal obligations</li>
            </ul>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Data Sharing & Security</h2>
            <p className="leading-relaxed">
              We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers 
              (e.g., email platforms, payment processors) who assist us in operating our website, subject to confidentiality agreements. 
              We implement industry-standard security measures to protect your data.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Your Rights</h2>
            <p className="leading-relaxed">You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li className="leading-relaxed">Access, correct, or delete your personal information</li>
              <li className="leading-relaxed">Opt out of marketing communications</li>
              <li className="leading-relaxed">Request a copy of the data we hold about you</li>
            </ul>
            <p className="leading-relaxed mt-2">
              To exercise these rights, please contact us at <a href="mailto:privacy@somalilandmuseum.org" className="text-green hover:underline">privacy@somalilandmuseum.org</a>.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Cookies</h2>
            <p className="leading-relaxed">
              Our website uses cookies to enhance your experience. You can set your browser to refuse cookies, but some parts of the site may not function properly.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Changes to This Policy</h2>
            <p className="leading-relaxed">
              We may update this privacy policy from time to time. Changes will be posted on this page with an updated revision date.
            </p>
            
            <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-500">
              <p className="leading-relaxed">For any privacy-related concerns, write to:</p>
              <p className="font-semibold mt-1">Somaliland National Museum, Independence Avenue, Hargeisa, Somaliland</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}