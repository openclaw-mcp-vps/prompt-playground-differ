export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          For AI developers &amp; prompt engineers
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Compare AI prompt outputs{" "}
          <span className="text-[#58a6ff]">side-by-side</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Run the same prompt across GPT-4, Claude, and Gemini simultaneously. Diff the outputs, track latency and cost, and ship better AI products faster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
          >
            Start for $39/mo
          </a>
          <a
            href="#features"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-lg"
          >
            See how it works
          </a>
        </div>
        {/* Mock UI preview */}
        <div id="features" className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["GPT-4o", "Claude 3.5", "Gemini 1.5"].map((model, i) => (
              <div key={model} className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#58a6ff] font-mono text-sm font-semibold">{model}</span>
                  <span className="text-xs text-[#8b949e]">{["1.2s", "0.9s", "1.5s"][i]}</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-[#21262d] rounded w-full"></div>
                  <div className="h-2 bg-[#21262d] rounded w-4/5"></div>
                  <div className={`h-2 rounded w-3/5 ${i === 1 ? "bg-[#1f6feb]" : "bg-[#21262d]"}`}></div>
                  <div className="h-2 bg-[#21262d] rounded w-full"></div>
                  <div className={`h-2 rounded w-2/3 ${i === 0 ? "bg-[#388bfd33]" : "bg-[#21262d]"}`}></div>
                </div>
                <div className="mt-3 flex gap-2">
                  <span className="text-xs bg-[#21262d] px-2 py-1 rounded text-[#8b949e]">$0.00{i + 2}</span>
                  <span className="text-xs bg-[#21262d] px-2 py-1 rounded text-[#8b949e]">{["312", "289", "401"][i]} tok</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wider mb-2">Pro</div>
          <div className="flex items-end gap-1 mb-4">
            <span className="text-5xl font-bold text-white">$39</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <p className="text-[#8b949e] mb-6">Everything you need to iterate on prompts and ship faster.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Unlimited prompt experiments",
              "OpenAI, Anthropic & Google APIs",
              "Side-by-side diff highlighting",
              "Latency & cost tracking",
              "Experiment history & versioning",
              "Export results as CSV/JSON"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg text-center transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Do I need to provide my own API keys?",
              a: "Yes. You bring your own OpenAI, Anthropic, and Google API keys. We never store them — they're saved locally in your browser session."
            },
            {
              q: "How does the diff highlighting work?",
              a: "We run a character-level diff across all model outputs and highlight additions, deletions, and changes inline so you can spot differences at a glance."
            },
            {
              q: "Can I cancel anytime?",
              a: "Absolutely. Cancel from your billing portal at any time. You keep access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Prompt Playground Differ. All rights reserved.
      </footer>
    </main>
  )
}
