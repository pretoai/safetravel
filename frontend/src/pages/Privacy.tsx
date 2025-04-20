import React from 'react';

const Privacy: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
          <p className="text-gray-700">
            At Preto.ai, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you use our website and mobile application. 
            Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, 
            please do not access the application.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
          <p className="text-gray-700 mb-4">
            We collect information about you in various ways when you use our platform:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              <strong>Personal Data:</strong> When you create an account, we collect your name, email address, 
              username, and password. If you choose to login through social media platforms, we may receive 
              additional profile information.
            </li>
            <li>
              <strong>Profile Information:</strong> You may choose to provide additional information in your 
              profile such as a profile picture, travel preferences, and biographical information.
            </li>
            <li>
              <strong>Usage Data:</strong> We collect information about how you interact with our platform, 
              including pages visited, features used, and time spent on the platform.
            </li>
            <li>
              <strong>Location Data:</strong> With your consent, we collect location data to provide 
              location-based safety features and recommendations.
            </li>
            <li>
              <strong>Device Information:</strong> We collect information about your device, including device 
              type, operating system, browser type, and IP address.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
          <p className="text-gray-700 mb-4">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Provide and maintain our services</li>
            <li>Personalize your experience with location-based safety insights</li>
            <li>Improve and optimize our platform</li>
            <li>Communicate with you about updates, features, or support</li>
            <li>Process transactions and manage your account</li>
            <li>Ensure the security and integrity of our platform</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Sharing Your Information</h2>
          <p className="text-gray-700 mb-4">
            We may share your information with:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              <strong>Service Providers:</strong> Third-party vendors who help us operate our platform, 
              process payments, and analyze data.
            </li>
            <li>
              <strong>Business Partners:</strong> Trusted partners who help us provide and improve our services.
            </li>
            <li>
              <strong>Legal Requirements:</strong> When required by law, court order, or government regulation.
            </li>
            <li>
              <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.
            </li>
          </ul>
          <p className="text-gray-700 mt-4">
            We do not sell your personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
          <p className="text-gray-700">
            We implement appropriate technical and organizational measures to protect your personal information. 
            However, no method of transmission over the Internet or electronic storage is 100% secure, and we 
            cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Your Privacy Rights</h2>
          <p className="text-gray-700 mb-4">
            Depending on your location, you may have rights regarding your personal information, including:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Access to your personal information</li>
            <li>Correction of inaccurate information</li>
            <li>Deletion of your personal information</li>
            <li>Restriction or objection to processing</li>
            <li>Data portability</li>
            <li>Withdrawal of consent</li>
          </ul>
          <p className="text-gray-700 mt-4">
            To exercise these rights, please contact us at privacy@preto.ai.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Cookies and Similar Technologies</h2>
          <p className="text-gray-700">
            We use cookies and similar tracking technologies to enhance your experience on our platform. 
            You can control cookie preferences through your browser settings, but disabling cookies may 
            affect the functionality of our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Children's Privacy</h2>
          <p className="text-gray-700">
            Our platform is not intended for individuals under 16 years of age. We do not knowingly collect 
            personal information from children under 16. If we become aware that we have collected personal 
            information from a child under 16, we will take steps to delete such information.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Changes to This Privacy Policy</h2>
          <p className="text-gray-700">
            We may update our Privacy Policy from time to time. We will notify you of any changes by posting 
            the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to 
            review this Privacy Policy periodically for any changes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions about this Privacy Policy, please contact us at:
          </p>
          <p className="text-gray-700 mt-2">
            Email: privacy@preto.ai<br />
            Address: 123 Tech Plaza, San Francisco, CA 94107
          </p>
        </section>
      </div>
      
      <div className="mt-12 text-gray-500 text-sm">
        Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
    </div>
  );
};

export default Privacy; 