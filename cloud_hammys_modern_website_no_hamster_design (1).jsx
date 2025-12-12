import React from "react";

// Cloud Hammy's — Single-file React component
// TailwindCSS utility classes assumed to be available in the host project.
// Uses modern, minimal visual language (no hamster imagery).
// Default export a single React component that can be used as the main App.

export default function CloudHammysApp() {
  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      {/* Top navigation */}
      <header className="backdrop-blur-sm sticky top-0 z-40 bg-white/60 border-b border-slate-200">
        <nav className="max-w-6xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-semibold">CH</div>
            <div>
              <div className="font-semibold">Cloud Hammy's</div>
              <div className="text-xs text-slate-500">Modern Cloud Hosting & Tools</div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <a className="text-sm hover:text-indigo-600" href="#features">Features</a>
            <a className="text-sm hover:text-indigo-600" href="#pricing">Pricing</a>
            <a className="text-sm hover:text-indigo-600" href="#docs">Docs</a>
            <a className="text-sm hover:text-indigo-600" href="#contact">Contact</a>
            <a className="ml-3 inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm shadow-sm hover:shadow-md" href="#signup">Get Started</a>
          </div>

          <div className="md:hidden">
            {/* mobile menu button (non-functional placeholder) */}
            <button aria-label="Open menu" className="p-2 rounded-md bg-slate-100">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-slate-700">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main>
        <section className="max-w-6xl mx-auto px-6 lg:px-8 py-16 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Scalable cloud infrastructure — <span className="text-indigo-600">built for simplicity</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600">Cloud Hammy's provides fast, secure, and developer-friendly cloud hosting and platform tools — with clear pricing and modern tooling for teams and solo creators.</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a id="signup" className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow hover:shadow-lg" href="#pricing">Start free</a>
              <a className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-200 text-slate-700" href="#docs">See docs</a>
            </div>

            <div className="mt-6 text-sm text-slate-500">Trusted by developers — optimized for speed and predictability.</div>

            <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-slate-600">
              <div>
                <div className="font-semibold">99.99% uptime SLA</div>
                <div className="mt-1 text-slate-500">Reliable infrastructure</div>
              </div>
              <div>
                <div className="font-semibold">Per-second billing</div>
                <div className="mt-1 text-slate-500">Only pay for what you use</div>
              </div>
              <div>
                <div className="font-semibold">Developer APIs</div>
                <div className="mt-1 text-slate-500">Complete REST + SDKs</div>
              </div>
            </div>
          </div>

          {/* Right column: abstract visual */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md p-8 rounded-2xl bg-gradient-to-b from-slate-50 to-white shadow-lg border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs text-slate-500 uppercase">Instance</div>
                  <div className="text-sm font-medium">hammy-small</div>
                </div>
                <div className="text-xs text-slate-400">Active</div>
              </div>

              <div className="h-36 rounded-lg bg-gradient-to-br from-indigo-50 via-cyan-50 to-white flex items-center justify-center border border-slate-100">
                {/* abstract SVG cloud + lines */}
                <svg width="220" height="120" viewBox="0 0 220 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="g1" x1="0" x2="1">
                      <stop offset="0%" stopColor="#6366F1" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.12" />
                    </linearGradient>
                  </defs>

                  <rect x="10" y="20" width="200" height="80" rx="14" fill="url(#g1)" />

                  <path d="M30 60h40" stroke="#0EA5A4" strokeWidth="3" strokeLinecap="round" />
                  <path d="M80 50h45" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="160" cy="50" r="18" fill="#fff" opacity="0.6" stroke="#C7D2FE" />

                </svg>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-slate-600">
                <div>
                  <div className="font-semibold">CPU</div>
                  <div className="mt-1 text-slate-400">2 vCPU</div>
                </div>
                <div>
                  <div className="font-semibold">RAM</div>
                  <div className="mt-1 text-slate-400">4 GB</div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <h3 className="text-lg font-semibold">Simple Deployments</h3>
              <p className="mt-3 text-slate-500">Push from Git or use our CLI to deploy in seconds. Built for CI workflows and previews.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <h3 className="text-lg font-semibold">Secure by Default</h3>
              <p className="mt-3 text-slate-500">Automatic TLS, private networking, and role-based access controls for teams.</p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <h3 className="text-lg font-semibold">Observability</h3>
              <p className="mt-3 text-slate-500">Built-in logs, metrics, and alerts so you can monitor performance without additional setup.</p>
            </div>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-50 to-white border border-slate-100 shadow">
              <h4 className="font-semibold">APIs & SDKs</h4>
              <p className="mt-3 text-slate-500">RESTful APIs and official SDKs (Node, Python, Go) to automate workflows and billing.</p>
              <div className="mt-4">
                <code className="block p-3 rounded bg-slate-100 text-sm">curl -X POST /deploy --data '{{"branch":"main"}}'</code>
              </div>
            </div>

            <div className="rounded-2xl p-6 bg-gradient-to-br from-slate-50 to-white border border-slate-100 shadow">
              <h4 className="font-semibold">Cost Controls</h4>
              <p className="mt-3 text-slate-500">Budgets, alerts, and per-resource caps so teams never get surprised on billing.</p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="max-w-6xl mx-auto px-6 lg:px-8 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold">Pricing that grows with you</h2>
            <p className="mt-2 text-slate-500">Transparent plans — start free, scale when ready.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="text-xs uppercase text-slate-500">Free</div>
              <div className="mt-3 text-3xl font-extrabold">$0</div>
              <div className="mt-4 text-slate-600">Ideal for experimentation and personal projects.</div>
              <ul className="mt-4 space-y-2 text-slate-600 text-sm">
                <li>1 vCPU · 1 GB RAM</li>
                <li>1000 monthly hours</li>
                <li>Community support</li>
              </ul>
              <a className="mt-6 inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white" href="#signup">Choose</a>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 shadow-lg bg-white">
              <div className="text-xs uppercase text-indigo-600">Popular</div>
              <div className="mt-3 text-3xl font-extrabold">$29</div>
              <div className="mt-1 text-sm text-slate-500">/month</div>
              <div className="mt-4 text-slate-600">Best for small teams and prototypes.</div>
              <ul className="mt-4 space-y-2 text-slate-600 text-sm">
                <li>4 vCPU · 8 GB RAM</li>
                <li>Unlimited previews</li>
                <li>Email support</li>
              </ul>
              <a className="mt-6 inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white" href="#signup">Get started</a>
            </div>

            <div className="p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="text-xs uppercase text-slate-500">Business</div>
              <div className="mt-3 text-3xl font-extrabold">Custom</div>
              <div className="mt-4 text-slate-600">For larger teams — custom SLAs and dedicated support.</div>
              <ul className="mt-4 space-y-2 text-slate-600 text-sm">
                <li>Dedicated instances</li>
                <li>Enhanced security</li>
                <li>Priority support</li>
              </ul>
              <a className="mt-6 inline-block px-4 py-2 rounded-lg border border-slate-200 text-slate-700" href="#contact">Contact</a>
            </div>
          </div>
        </section>

        {/* Docs Highlight + CTA */}
        <section id="docs" className="max-w-6xl mx-auto px-6 lg:px-8 py-16 bg-slate-50 rounded-2xl mx-6">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-semibold">Developer-first docs & tools</h3>
              <p className="mt-3 text-slate-600">Quickstart guides, SDK examples, and a well-documented API to help you ship faster.</p>
              <div className="mt-6">
                <a className="inline-block px-4 py-2 rounded-lg bg-white border border-slate-200 shadow-sm" href="#">View docs</a>
              </div>
            </div>

            <div>
              <div className="rounded-xl p-4 bg-white border border-slate-100 shadow-sm">
                <pre className="text-xs text-slate-600 overflow-auto"><code>import CH from 'chammys-sdk'

const client = new CH({ apiKey: process.env.CH_API_KEY })
await client.instances.create({ name: 'hammy-app', region: 'sg' })</code></pre>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Footer */}
        <footer id="contact" className="max-w-6xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-lg">Get in touch</h4>
              <p className="mt-3 text-slate-600">Have questions or need a custom plan? Send us a message and our team will respond within one business day.</p>

              <form className="mt-6 grid gap-3 max-w-md">
                <input className="p-3 rounded-lg border border-slate-200" placeholder="Your name" />
                <input className="p-3 rounded-lg border border-slate-200" placeholder="Email" />
                <textarea className="p-3 rounded-lg border border-slate-200" placeholder="Message" rows={4} />
                <button className="mt-2 inline-block px-4 py-3 rounded-lg bg-indigo-600 text-white">Send message</button>
              </form>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h5 className="font-semibold">Office</h5>
                <p className="mt-2 text-slate-600">Jakarta, Indonesia · Remote-first</p>

                <div className="mt-4">
                  <a className="text-sm text-slate-600 block">support@cloudhammys.example</a>
                  <a className="text-sm text-slate-600 block mt-1">Status: <span className="text-green-600 font-medium">All systems operational</span></a>
                </div>
              </div>

              <div className="mt-6 text-sm text-slate-500">© {new Date().getFullYear()} Cloud Hammy's — Built with care. No hamster imagery included.</div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
