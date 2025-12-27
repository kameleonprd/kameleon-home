export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold">Kameleon</div>
          <div className="flex items-center gap-4">
            <a href="/pricing" className="text-gray-600 hover:text-gray-900">
              Pricing
            </a>
            <a href="/features" className="text-gray-600 hover:text-gray-900">
              Features
            </a>
            <a
              href="/login"
              className="px-4 py-2 text-gray-600 hover:text-gray-900"
            >
              Sign In
            </a>
            <a
              href="/register"
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
            >
              Get Started
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            PRDs That Land on the First Pass
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Stop guessing what your stakeholders want. Kameleon learns individual
            reviewer preferences and transforms your drafts to match their
            expectations automatically.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="/register"
              className="px-8 py-3 bg-black text-white rounded-lg text-lg hover:bg-gray-800"
            >
              Start Free Trial
            </a>
            <a
              href="/features"
              className="px-8 py-3 border border-gray-300 rounded-lg text-lg hover:border-gray-400"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <FeatureCard
            title="Axioms"
            description="Set guiding principles for all your content. Be factual. Every sentence counts."
          />
          <FeatureCard
            title="Templates"
            description="Structure documents for Engineering, Product, or Leadership audiences."
          />
          <FeatureCard
            title="Personas"
            description="Train reviewer profiles with real examples. Apply automatically."
          />
        </div>

        {/* How It Works */}
        <div className="mt-32">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Step
              number={1}
              title="Create a Persona"
              description="Add your reviewer (e.g., 'Sarah, VP Engineering')"
            />
            <Step
              number={2}
              title="Provide Examples"
              description="Share what they liked, disliked, or revised"
            />
            <Step
              number={3}
              title="Train the Profile"
              description="We extract their preferences automatically"
            />
            <Step
              number={4}
              title="Transform Drafts"
              description="Apply the persona to any document"
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 mt-20 border-t">
        <div className="flex items-center justify-between">
          <div className="text-gray-600">© 2024 Kameleon. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="/terms" className="text-gray-600 hover:text-gray-900">
              Terms
            </a>
            <a href="/privacy" className="text-gray-600 hover:text-gray-900">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 bg-white rounded-xl border">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
        {number}
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
