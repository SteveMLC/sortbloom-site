import Link from 'next/link';

export const metadata = {
  title: 'Terms of Service — SortBloom',
  description: 'Terms of service for SortBloom mobile game',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link 
          href="/"
          className="inline-block mb-8 text-zen-green hover:underline"
        >
          ← Back to Home
        </Link>
        
        <h1 className="text-5xl font-bold text-zen-green mb-8">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none space-y-6 text-text-dark/80">
          <p className="text-sm text-text-dark/60">Last updated: February 26, 2026</p>
          
          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Agreement to Terms</h2>
            <p>
              By downloading, installing, or playing SortBloom, you agree to be bound by these 
              Terms of Service. If you do not agree to these terms, please do not use the game.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">License to Use</h2>
            <p>
              Go7Studio grants you a personal, non-exclusive, non-transferable, revocable license 
              to download, install, and play SortBloom for your personal, non-commercial use.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">User Conduct</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Modify, reverse engineer, or attempt to extract source code from the game</li>
              <li>Use cheats, exploits, or automation software</li>
              <li>Distribute or make copies of the game</li>
              <li>Use the game for any illegal purposes</li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Intellectual Property</h2>
            <p>
              All content, features, and functionality of SortBloom, including but not limited to 
              graphics, audio, game mechanics, and design, are owned by Go7Studio and protected by 
              copyright, trademark, and other intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Disclaimer of Warranties</h2>
            <p>
              SortBloom is provided "as is" without warranties of any kind, either express or implied. 
              We do not guarantee that the game will be error-free, uninterrupted, or free of viruses.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Limitation of Liability</h2>
            <p>
              Go7Studio shall not be liable for any indirect, incidental, special, consequential, 
              or punitive damages resulting from your use or inability to use the game.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Updates and Changes</h2>
            <p>
              We reserve the right to modify, update, or discontinue SortBloom at any time without 
              notice. We may also update these Terms of Service, and continued use of the game 
              constitutes acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Termination</h2>
            <p>
              We may terminate or suspend your access to SortBloom immediately, without prior notice, 
              if you breach these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-zen-green mt-12 mb-4">Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <ul className="list-none space-y-2">
              <li>Email: support@go7studio.com</li>
              <li>Twitter: @sortbloom</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
