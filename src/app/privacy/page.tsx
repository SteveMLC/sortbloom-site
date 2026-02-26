import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy — SortBloom',
  description: 'Privacy policy for SortBloom mobile game',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link 
          href="/"
          className="inline-block mb-8 text-zen-green hover:underline"
        >
          ← Back to Home
        </Link>
        
        <h1 className="text-5xl font-bold text-zen-green mb-8">Privacy Policy</h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-text-dark/80">
          <p className="text-sm text-text-dark/60">Last updated: February 26, 2026</p>
          
          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Introduction</h2>
            <p>
              Go7Studio ("we," "our," or "us") operates the SortBloom mobile application. 
              This page informs you of our policies regarding the collection, use, and disclosure 
              of personal data when you use our Service.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Information We Collect</h2>
            <p>
              SortBloom is designed with privacy in mind. We collect minimal information to provide 
              you with the best gaming experience:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Game Progress:</strong> Your puzzle progress, achievements, and garden growth 
                are stored locally on your device.
              </li>
              <li>
                <strong>Analytics:</strong> We may collect anonymous usage data to improve the game, 
                including level completion rates and feature usage.
              </li>
              <li>
                <strong>Crash Reports:</strong> Anonymous crash data to help us fix bugs and improve stability.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Data Storage</h2>
            <p>
              All game progress is stored locally on your device. We do not store your personal 
              game data on our servers. If you uninstall the app, your progress will be lost unless 
              backed up through your device's backup system.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Third-Party Services</h2>
            <p>
              SortBloom may use third-party services for analytics and crash reporting. These services 
              may collect information to help us improve the game. These third parties have their own 
              privacy policies governing their use of your information.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Children's Privacy</h2>
            <p>
              SortBloom is suitable for all ages. We do not knowingly collect personally identifiable 
              information from children under 13. The game does not require any personal information 
              to play.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Offline Play</h2>
            <p>
              SortBloom works completely offline. No internet connection is required to play the game 
              or save your progress.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Changes to This Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes 
              by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <ul className="list-none space-y-2">
              <li>Email: privacy@go7studio.com</li>
              <li>Twitter: @sortbloom</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
