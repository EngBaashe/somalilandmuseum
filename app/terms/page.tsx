// app/terms/page.tsx
export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-4">Terms of Use</h1>
          <div className="w-20 h-1 bg-red mb-6" />
          <p className="text-gray-600 text-sm mb-8">Effective date: {new Date().toLocaleDateString()}</p>
          
          <div className="prose prose-green max-w-none space-y-6 text-gray-700">
            <p className="text-base leading-relaxed">
              Welcome to the Somaliland National Museum website. By accessing or using our website, you agree to comply with these Terms of Use. 
              If you do not agree, please do not use our site.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Use of Content</h2>
            <p className="leading-relaxed">
              All text, images, videos, and other materials on this website are owned or licensed by the Somaliland National Museum. 
              You may view, download, and print pages for personal, non-commercial use only. You may not reproduce, distribute, modify, or 
              publicly display any content without prior written permission.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">User Conduct</h2>
            <p className="leading-relaxed">You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li className="leading-relaxed">Use the website for any unlawful purpose</li>
              <li className="leading-relaxed">Attempt to gain unauthorized access to any part of the site</li>
              <li className="leading-relaxed">Transmit viruses, malware, or harmful code</li>
              <li className="leading-relaxed">Harass, abuse, or harm others through interactive features</li>
              <li className="leading-relaxed">Post false or misleading information</li>
            </ul>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Tickets & Donations</h2>
            <p className="leading-relaxed">
              When purchasing tickets or making donations, you agree to provide accurate payment information. All sales are final unless otherwise stated. 
              We reserve the right to cancel orders suspected of fraud.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Third-Party Links</h2>
            <p className="leading-relaxed">
              Our website may link to external sites (e.g., payment processors, social media). We are not responsible for the content or privacy practices of those sites.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Limitation of Liability</h2>
            <p className="leading-relaxed">
              To the fullest extent permitted by law, the Somaliland National Museum shall not be liable for any indirect, incidental, or consequential damages 
              arising from your use of the website, even if advised of the possibility of such damages.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Changes to Terms</h2>
            <p className="leading-relaxed">
              We may update these Terms of Use from time to time. Continued use of the site after changes constitutes acceptance of the new terms.
            </p>
            
            <h2 className="text-xl font-bold text-green mt-8 mb-3">Governing Law</h2>
            <p className="leading-relaxed">
              These terms are governed by the laws of Somaliland. Any disputes shall be resolved in the courts of Hargeisa.
            </p>
            
            <div className="mt-8 pt-4 border-t border-gray-200 text-sm text-gray-500">
              <p className="leading-relaxed">For questions about these Terms, contact: <a href="mailto:legal@somalilandmuseum.org" className="text-green hover:underline">legal@somalilandmuseum.org</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}   