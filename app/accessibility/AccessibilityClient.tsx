// app/accessibility/AccessibilityClient.tsx
"use client";

export default function AccessibilityClient() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-16">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-green mb-4">Accessibility Statement</h1>
          <div className="w-20 h-1 bg-red mb-6" />
          <p className="text-gray-600 text-sm mb-8">Last updated: {new Date().toLocaleDateString()}</p>

          <div className="prose prose-green max-w-none space-y-6 text-gray-700">
            <p className="text-base leading-relaxed">
              The Somaliland National Museum is committed to ensuring digital accessibility for all visitors, including people with disabilities.
              We strive to provide an inclusive online experience that conforms to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.
            </p>

            <h2 className="text-xl font-bold text-green mt-8 mb-3">Accessibility Features on This Website</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li className="leading-relaxed">
                <strong>Keyboard navigation:</strong> All interactive elements can be accessed using a keyboard (Tab, Enter, Escape).
              </li>
              <li className="leading-relaxed">
                <strong>Skip to content link:</strong> A hidden link at the beginning of each page allows screen reader users to bypass navigation.
              </li>
              <li className="leading-relaxed">
                <strong>Color contrast:</strong> Text and background combinations meet minimum contrast ratios (4.5:1 for normal text).
              </li>
              <li className="leading-relaxed">
                <strong>Responsive design:</strong> The website adapts to different screen sizes, including mobile and tablet.
              </li>
              <li className="leading-relaxed">
                <strong>Alt text for images:</strong> All meaningful images have descriptive alternative text.
              </li>
              <li className="leading-relaxed">
                <strong>ARIA labels:</strong> Custom controls (dropdowns, menus, search) include appropriate ARIA attributes.
              </li>
            </ul>

            <h2 className="text-xl font-bold text-green mt-8 mb-3">Assistive Technology Support</h2>
            <p className="leading-relaxed">
              This website is compatible with major screen readers (NVDA, JAWS, VoiceOver) and browser zoom functions up to 200% without loss of content or functionality.
            </p>

            <h2 className="text-xl font-bold text-green mt-8 mb-3">Ongoing Efforts</h2>
            <p className="leading-relaxed">
              We regularly audit our website using automated tools and manual testing. Our team is trained on inclusive design practices.
              If you encounter any accessibility barriers, please let us know.
            </p>

            <h2 className="text-xl font-bold text-green mt-8 mb-3">Feedback &amp; Contact</h2>
            <p className="leading-relaxed">
              We welcome your feedback on the accessibility of our website. If you experience difficulty accessing any content or feature, please contact us:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li className="leading-relaxed">
                Email: <a href="mailto:accessibility@somalilandmuseum.org" className="text-green hover:underline">accessibility@somalilandmuseum.org</a>
              </li>
              <li className="leading-relaxed">Phone: +252 63 1234567</li>
              <li className="leading-relaxed">In person: Ask at the museum's front desk for assistance</li>
            </ul>
            <p className="leading-relaxed">We aim to respond to accessibility concerns within 5 business days.</p>

            <div className="mt-8 p-4 bg-green/5 rounded-lg border-l-4 border-green">
              <p className="font-semibold text-green">Alternative Formats</p>
              <p className="text-sm leading-relaxed mt-1">
                If you need this privacy policy or any other page in an alternative format (large print, audio, braille), please contact us.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}