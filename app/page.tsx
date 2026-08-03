"use client";

import { useEffect } from "react";

const channels = [
  { name: "Direct", value: 47.5, note: "Brand, returning users and unattributed visits" },
  { name: "Organic search", value: 35.26, note: "Docs, comparisons, model and editorial pages" },
  { name: "Referrals", value: 5.83, note: "GitHub, Product Hunt and developer media" },
  { name: "Organic social", value: 3.38, note: "Community and creator distribution" },
  { name: "Paid search", value: 2.46, note: "A supporting acquisition layer" },
  { name: "Gen AI", value: 2.26, note: "Answer engines and AI assistants" },
  { name: "Paid social", value: 1.78, note: "Campaign amplification" },
  { name: "Email", value: 1.14, note: "Newsletter and lifecycle traffic" },
  { name: "Display", value: 0.31, note: "Minimal contribution" },
  { name: "Affiliates", value: 0.09, note: "Not yet a meaningful engine" },
];

const referrals = [
  { name: "Unclassified referral", value: 29.33, change: "Not disclosed" },
  { name: "GitHub", value: 22, change: "+38.47%" },
  { name: "Product Hunt", value: 13.63, change: "-30.67%" },
  { name: "daily.dev", value: 10.89, change: "-13.11%" },
  { name: "Substack", value: 8.48, change: "+269.09%" },
];

const countries = [
  { name: "India", value: 12.03, change: "+56.65%" },
  { name: "United States", value: 9.5, change: "+15.58%" },
  { name: "Indonesia", value: 6.36, change: "+51.41%" },
  { name: "China", value: 3.41, change: "-12.53%" },
  { name: "Saudi Arabia", value: 3.12, change: "+119.18%" },
];

const milestones = [
  {
    date: "Mar 2025",
    title: "Start with a trusted open-source base",
    body: "A ten-person team formed in a week, forked Roo Code and launched from an already-familiar VS Code workflow. Early changes focused on fewer setup steps, useful defaults and free credits.",
    href: "https://blog.kilo.ai/p/kilo-code-speedrunning-open-source-coding-ai",
  },
  {
    date: "Jun 2025",
    title: "Earn model-market visibility",
    body: "Within three months Kilo reported reaching the top three on OpenRouter. Model choice and provider-rate pricing became both a product promise and a reason to talk about the product.",
    href: "https://blog.kilo.ai/p/3-months-of-kilo-code-from-zero-to",
  },
  {
    date: "Aug 2025",
    title: "Turn usage into proof",
    body: "Kilo reported 220K+ downloads and one trillion monthly tokens in under five months. The team published how it used Kilo itself, converting internal usage into credible product education.",
    href: "https://blog.kilo.ai/p/how-we-use-kilo-code-to-build-kilo",
  },
  {
    date: "Apr 2026",
    title: "Rebuild for portability and orchestration",
    body: "A portable OpenCode-based core replaced VS Code-specific plumbing. The same engine could now serve IDE, CLI and cloud workflows, with parallel agents and worktrees as the new story.",
    href: "https://blog.kilo.ai/p/new-kilo-for-vs-code-is-live",
  },
  {
    date: "May 2026",
    title: "Relaunch the changed product",
    body: "Kilo returned to Product Hunt after crossing 3M reported downloads. A 20% pre-release, community feedback and rapid public fixes helped turn a risky migration into another distribution moment.",
    href: "https://blog.kilo.ai/p/were-back-on-product-hunt-new-vs-code",
  },
  {
    date: "Jun-Jul 2026",
    title: "Scale into a platform, then gain validation",
    body: "Similarweb estimated 1.66M June visits. In July, Anaconda announced its acquisition of Kilo, validating the strategic value of an open, model-agnostic agent layer for enterprise AI development.",
    href: "https://blog.kilo.ai/p/anaconda-acquires-kilo-code",
  },
];

const sources = [
  ["Kilo homepage and product promise", "https://kilo.ai/"],
  ["Kilo open-source commitments", "https://kilo.ai/open"],
  ["Kilo product documentation", "https://kilo.ai/docs/getting-started"],
  ["Kilo pricing", "https://kilo.ai/pricing"],
  ["March 2025 launch post", "https://blog.kilo.ai/p/kilo-code-speedrunning-open-source-coding-ai"],
  ["Three-month retrospective", "https://blog.kilo.ai/p/3-months-of-kilo-code-from-zero-to"],
  ["Three-million-download retrospective", "https://blog.kilo.ai/p/what-we-learned-from-3-million-downloads"],
  ["April 2026 product rebuild", "https://blog.kilo.ai/p/new-kilo-for-vs-code-is-live"],
  ["May 2026 Product Hunt relaunch", "https://blog.kilo.ai/p/were-back-on-product-hunt-new-vs-code"],
  ["Kilo comparison content hub", "https://kilo.ai/compare"],
  ["Kilo model leaderboard", "https://kilo.ai/leaderboard"],
];

function SectionHead({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <div className="section-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  );
}

function Folio({ page, chapter }: { page: string; chapter: string }) {
  return (
    <div className="page-folio" aria-hidden="true">
      <span>PFF field report · Kilo AI</span>
      <span>{chapter}</span>
      <b>{page}</b>
    </div>
  );
}

export default function Home() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="report">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Kilo AI case study home">
          <span className="brand-mark">PFF</span>
          <span>PFF field notes</span>
        </a>
        <nav aria-label="Page navigation">
          <a href="#product">Product</a>
          <a href="#growth">Growth</a>
          <a href="#channels">Channels</a>
          <a href="#playbook">Playbook</a>
        </nav>
        <a className="source-link" href="#sources">Kilo AI report <span aria-hidden="true">↘</span></a>
      </header>

      <section className="hero report-page" id="top" data-reveal>
        <Folio page="01" chapter="Cover" />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span></span> Growth strategy case study · August 2026</p>
            <h1>Kilo AI: how <em>openness</em> became distribution</h1>
            <p className="hero-deck">
              A detailed report on how an open-source coding agent used familiar workflows, model freedom, community proof and search capture to grow in a market full of well-funded incumbents.
            </p>
            <div className="cover-byline">
              <span className="pff-signature">PFF</span>
              <div><b>Research and analysis by Gaurav Bisen</b><small>the pff guy · GTM and growth advisor</small></div>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#verdict">Begin the report <span>↓</span></a>
              <a className="button secondary" href="#sources">Method and sources <span>↘</span></a>
            </div>
          </div>

          <aside className="hero-proof" aria-label="Headline growth metrics">
            <div className="proof-label">The central finding</div>
            <div className="hero-stat">
              <strong>82.76%</strong>
              <span>of traffic comes from direct and organic search</span>
            </div>
            <div className="proof-grid">
              <div><strong>1.66M</strong><span>June visits</span></div>
              <div><strong>18.1K</strong><span>Organic traffic</span></div>
              <div><strong>5.7K</strong><span>Referring domains</span></div>
              <div><strong>19K+</strong><span>GitHub stars</span></div>
            </div>
            <p className="proof-foot">Traffic figures are third-party estimates. Product and community figures are sourced from Kilo’s public materials.</p>
          </aside>
        </div>
        <div className="hero-note">
          <span className="note-index">Thesis</span>
          <p><strong>Kilo did not win by claiming a better base agent.</strong> It made adoption cheaper, safer and easier to distribute than the alternatives, then converted product activity into GitHub proof, launch moments and searchable demand.</p>
        </div>
      </section>

      <section className="verdict section report-page" id="verdict" data-reveal>
        <Folio page="02" chapter="Executive verdict" />
        <div className="verdict-number">01</div>
        <div className="verdict-body">
          <p className="kicker">Executive verdict</p>
          <h2>Kilo’s edge is not “a better coding agent.” It is a lower-friction market system around the agent.</h2>
          <p className="lead">
            The base agent is increasingly commoditized. Kilo’s defensible move was to sit above models and across workflows: open source code, 500+ model access, provider-rate pricing, BYOK, familiar IDE and CLI surfaces, and portable sessions. That promise naturally generates GitHub activity, model-launch content, comparisons, community contribution and return traffic.
          </p>
          <div className="equation" aria-label="Kilo growth equation">
            <div><span>01</span><b>Existing workflow</b><small>IDE, CLI, cloud</small></div>
            <i>×</i>
            <div><span>02</span><b>Cheap trial</b><small>Free tool and models</small></div>
            <i>×</i>
            <div><span>03</span><b>Visible trust</b><small>Open source and BYOK</small></div>
            <i>×</i>
            <div><span>04</span><b>Public proof</b><small>Usage, launches, community</small></div>
          </div>
        </div>
      </section>

      <section className="section product report-page" id="product" data-reveal>
        <Folio page="03" chapter="Product strategy" />
        <SectionHead
          kicker="The product strategy"
          title="A control layer, not another destination"
          copy="Kilo minimizes the cost of trying and expanding the product. Developers can start inside tools they already use, keep their preferred models and only adopt more of the platform when the workflow earns it."
        />
        <div className="product-stack" data-reveal>
          <div className="stack-row surface">
            <div className="stack-label"><span>Where work happens</span><b>Adoption surfaces</b></div>
            <div className="stack-items"><span>VS Code</span><span>JetBrains</span><span>CLI</span><span>Cloud</span><span>Slack</span></div>
          </div>
          <div className="stack-row orchestration">
            <div className="stack-label"><span>What persists</span><b>Agent orchestration</b></div>
            <div className="stack-items"><span>Sessions</span><span>Modes</span><span>Worktrees</span><span>Review</span><span>Teams</span></div>
          </div>
          <div className="stack-row models">
            <div className="stack-label"><span>What powers it</span><b>Open model layer</b></div>
            <div className="stack-items"><span>500+ models</span><span>BYOK</span><span>Local models</span><span>Zero markup</span></div>
          </div>
        </div>
        <div className="product-lessons">
          <article><span>Acquisition</span><h3>Start without switching behavior</h3><p>The extension and CLI wedge avoids asking users to abandon an editor, provider or billing relationship before experiencing value.</p></article>
          <article><span>Expansion</span><h3>Add surfaces, keep context</h3><p>The shared engine turns a point tool into a platform. Each added surface expands usage without requiring a fresh mental model.</p></article>
          <article><span>Monetization</span><h3>Charge for coordination</h3><p>Individual tooling is free; teams pay for analytics, controls and governance. The commercial layer grows with organizational complexity.</p></article>
        </div>
      </section>

      <section className="section growth report-page" id="growth" data-reveal>
        <Folio page="04" chapter="Growth curve" />
        <SectionHead
          kicker="The growth curve"
          title="From launch spike to compounding discovery"
          copy="The first year shows three distinct phases: attention from launch communities, repeatable acquisition through search and referrals, then platform expansion that created new launch moments."
        />
        <div className="growth-dashboard" data-reveal>
          <div className="chart-card organic-card" data-reveal>
            <div className="card-head">
              <div><span>Ahrefs estimate</span><h3>Organic traffic, last year</h3></div>
              <div className="metric-up"><strong>18.1K</strong><span>+6.7K latest period</span></div>
            </div>
            <div className="bar-trajectory" aria-label="Directional organic traffic growth from August 2025 to August 2026">
              {[4, 5, 4, 7, 12, 15, 18, 22, 35, 42, 55, 74, 92].map((height, index) => (
                <div className="month-bar" key={index}><i style={{ height: `${height}%` }}></i></div>
              ))}
              <div className="chart-guide guide-one"></div>
              <div className="chart-guide guide-two"></div>
            </div>
            <div className="chart-axis"><span>Aug ’25</span><span>Jan ’26</span><span>Apr ’26</span><span>Aug ’26</span></div>
            <p className="chart-caption">Directional reconstruction of the supplied Ahrefs chart. Exact intermediate monthly values were not available.</p>
          </div>
          <div className="chart-card seo-card" data-reveal>
            <div className="card-head"><div><span>Search footprint</span><h3>Authority and discoverability</h3></div></div>
            <div className="seo-grid">
              <div><strong>75</strong><span>Domain rating</span></div>
              <div><strong>5.7K</strong><span>Referring domains</span><small>+565</small></div>
              <div><strong>59.1K</strong><span>Backlinks</span><small>+3K</small></div>
              <div><strong>378</strong><span>Organic keywords</span></div>
              <div><strong>$12.2K</strong><span>Traffic value</span><small>+$3.6K</small></div>
              <div><strong>252</strong><span>AI Overview mentions</span><small>+40</small></div>
            </div>
          </div>
        </div>

        <div className="timeline">
          {milestones.map((item, index) => (
            <article key={item.date} data-reveal>
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="timeline-content">
                <time>{item.date}</time>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <a href={item.href} target="_blank" rel="noreferrer">Primary source ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section channels report-page" id="channels" data-reveal>
        <Folio page="05" chapter="Traffic acquisition" />
        <SectionHead
          kicker="Traffic acquisition"
          title="The channel mix says product-led brand, not performance marketing"
          copy="Kilo’s estimated traffic is unusually concentrated in direct and organic search. Paid channels are present, but they do not explain the scale."
        />
        <div className="channel-summary" data-reveal>
          <div className="stacked" aria-label="Website traffic channel mix">
            {channels.map((channel) => <span key={channel.name} style={{ width: `${channel.value}%` }} title={`${channel.name}: ${channel.value}%`}></span>)}
          </div>
          <div className="summary-points">
            <div><strong>82.76%</strong><span>Direct + organic</span></div>
            <div><strong>4.24%</strong><span>Paid search + paid social</span></div>
            <div><strong>2.26%</strong><span>Gen AI referrals</span></div>
          </div>
        </div>
        <div className="channel-table" role="table" aria-label="Traffic sources" data-reveal>
          {channels.map((channel, index) => (
            <div className="channel-row" role="row" key={channel.name}>
              <span className="rank">{String(index + 1).padStart(2, "0")}</span>
              <b>{channel.name}</b>
              <div className="mini-track"><i style={{ width: `${channel.value * 2}%` }}></i></div>
              <strong>{channel.value.toFixed(2)}%</strong>
              <small>{channel.note}</small>
            </div>
          ))}
        </div>
        <div className="interpretation">
          <span>What the movement suggests</span>
          <p>Ahrefs shows organic traffic up <strong>6.7K</strong> while estimated paid traffic fell <strong>8K</strong> in the latest screenshot period. That is consistent with Kilo becoming less dependent on paid demand capture. It is not proof of causation because the underlying campaign calendar and first-party analytics are unavailable.</p>
        </div>
      </section>

      <section className="section referral-section report-page" data-reveal>
        <Folio page="06" chapter="Referral engine" />
        <SectionHead
          kicker="Referral and community loop"
          title="Developer ecosystems carry the message"
          copy="Only 5.83% of total traffic is classified as referral, but the composition is strategic: code hosting, launch platforms, developer news and owned editorial all appear in the top sources."
        />
        <div className="split-grid" data-reveal>
          <div className="data-card">
            <div className="card-head"><div><span>Share of referral traffic</span><h3>Top referring websites</h3></div></div>
            <div className="referral-bars">
              {referrals.map((item) => (
                <div className="referral-row" key={item.name}>
                  <div><b>{item.name}</b><span className={item.change.startsWith("+") ? "positive" : item.change.startsWith("-") ? "negative" : "neutral"}>{item.change}</span></div>
                  <div className="referral-track"><i style={{ width: `${item.value * 2.9}%` }}></i><strong>{item.value.toFixed(2)}%</strong></div>
                </div>
              ))}
            </div>
          </div>
          <div className="insight-card dark-card">
            <span className="card-index">Key signal</span>
            <h3>GitHub is both product infrastructure and acquisition media.</h3>
            <p>GitHub supplies 22% of measured referral traffic and grew 38.47% in the screenshot period. Every star, issue, pull request and release can create discovery, proof and re-engagement at once.</p>
            <div className="dark-proof"><strong>188 PRs</strong><span>Kilo says it processed this many in the second week after its April 2026 rebuild.</span></div>
          </div>
        </div>

        <div className="loop" aria-label="Kilo developer distribution loop" data-reveal>
          <div className="loop-center"><span>Kilo’s</span><strong>developer loop</strong></div>
          <div className="loop-step one"><span>01</span><b>Ship publicly</b><small>Releases, PRs, roadmap</small></div>
          <div className="loop-step two"><span>02</span><b>Earn attention</b><small>GitHub, PH, daily.dev</small></div>
          <div className="loop-step three"><span>03</span><b>Remove trial cost</b><small>Free tier and models</small></div>
          <div className="loop-step four"><span>04</span><b>Capture feedback</b><small>Discord, issues, reviews</small></div>
          <div className="loop-step five"><span>05</span><b>Create proof</b><small>Usage, benchmarks, stories</small></div>
          <div className="loop-arrow a1">→</div><div className="loop-arrow a2">↓</div><div className="loop-arrow a3">←</div><div className="loop-arrow a4">↑</div>
        </div>
      </section>

      <section className="section search-engine report-page" data-reveal>
        <Folio page="07" chapter="Search engine" />
        <SectionHead
          kicker="The search engine"
          title="Kilo created pages for the questions developers already ask"
          copy="The site is not a thin product landing page. It is a search portfolio spanning high-intent comparisons, model research, documentation, migration guides and fast-turn editorial coverage."
        />
        <div className="search-grid" data-reveal>
          <article><span>01</span><h3>Category comparisons</h3><p>Cursor vs Claude Code, Kilo vs Cursor, CLI alternatives and enterprise comparisons capture developers at a live buying decision.</p><a href="https://kilo.ai/compare" target="_blank" rel="noreferrer">View comparison hub ↗</a></article>
          <article><span>02</span><h3>Model intelligence</h3><p>A live leaderboard and dedicated model pages turn first-party usage into a reason to return, link and search beyond the Kilo brand.</p><a href="https://kilo.ai/leaderboard" target="_blank" rel="noreferrer">View leaderboard ↗</a></article>
          <article><span>03</span><h3>Problem-solving documentation</h3><p>Install, migration, providers, cost controls and platform guides address activation blockers while creating a broad technical search footprint.</p><a href="https://kilo.ai/docs/getting-started" target="_blank" rel="noreferrer">View docs ↗</a></article>
          <article><span>04</span><h3>Fast-turn model news</h3><p>Free-model partnerships, pricing changes and benchmark posts let Kilo borrow attention from every major model launch.</p><a href="https://blog.kilo.ai/" target="_blank" rel="noreferrer">View editorial ↗</a></article>
        </div>
        <div className="ai-visibility" data-reveal>
          <div><span>AI answer visibility</span><strong>252</strong><small>Google AI Overview responses</small></div>
          <div><span>AI answer visibility</span><strong>64</strong><small>ChatGPT responses</small></div>
          <div><span>AI answer visibility</span><strong>54</strong><small>Gemini responses</small></div>
          <div><span>AI answer visibility</span><strong>25</strong><small>Perplexity responses</small></div>
          <p>Ahrefs estimates from the supplied screenshot. These are citation or response counts, not site visits.</p>
        </div>
      </section>

      <section className="section geography report-page" data-reveal>
        <Folio page="08" chapter="Geographic reach" />
        <SectionHead
          kicker="Geographic reach"
          title="The model-flexible proposition travels well"
          copy="Kilo is not only a US developer story. Similarweb’s all-traffic estimate shows strong growth across India, Indonesia and Saudi Arabia, markets where price flexibility and access to free or local models can be especially resonant."
        />
        <div className="geo-layout" data-reveal>
          <div className="geo-bars">
            {countries.map((country) => (
              <div className="geo-row" key={country.name}>
                <div><b>{country.name}</b><span className={country.change.startsWith("+") ? "positive" : "negative"}>{country.change}</span></div>
                <div><i style={{ width: `${country.value * 6.5}%` }}></i><strong>{country.value.toFixed(2)}%</strong></div>
              </div>
            ))}
          </div>
          <aside className="geo-note">
            <span>Read the datasets correctly</span>
            <h3>All traffic and organic traffic tell different geographic stories.</h3>
            <p>Similarweb places India first at 12.03% of total visits. Ahrefs places the United States first for organic search at 42.2%, followed by India at 19.0%. The difference is expected because the tools model different traffic subsets.</p>
            <div><b>US organic</b><strong>7.6K</strong><small>42.2% share</small></div>
            <div><b>India organic</b><strong>3.4K</strong><small>19.0% share</small></div>
          </aside>
        </div>
      </section>

      <section className="section social-section report-page" data-reveal>
        <Folio page="09" chapter="Social distribution" />
        <SectionHead
          kicker="Social distribution"
          title="Social supports the engine. It is not the engine."
          copy="Combined organic and paid social account for 5.16% of website traffic. The measured social mix is concentrated in Facebook, with YouTube a distant second."
        />
        <div className="social-card" data-reveal>
          <div className="donut" aria-label="Social traffic share by platform"><div><strong>5.16%</strong><span>of total traffic</span></div></div>
          <div className="social-list">
            {[
              ["Facebook", "70.91%"], ["YouTube", "14.90%"], ["Reddit", "6.68%"], ["X / Twitter", "4.60%"], ["WhatsApp Web", "2.70%"], ["Other", "0.20%"],
            ].map(([name, value], index) => <div key={name}><span><i className={`social-dot dot-${index}`}></i>{name}</span><strong>{value}</strong></div>)}
          </div>
          <p className="social-caveat"><b>Do not over-read Facebook.</b> The screenshot does not reveal whether this traffic comes from groups, creators, ads or attribution artifacts. The defensible conclusion is simply that social is a secondary acquisition layer.</p>
        </div>
      </section>

      <section className="section playbook report-page" id="playbook" data-reveal>
        <Folio page="10" chapter="Growth playbook" />
        <SectionHead
          kicker="What Kilo did right"
          title="Seven choices that explain the growth"
          copy="These are the repeatable mechanisms supported by product evidence and the supplied traffic data."
        />
        <div className="playbook-grid" data-reveal>
          {[
            ["01", "Borrow the foundation, own the experience", "Forking Roo Code compressed time to market. Kilo spent its first cycles on onboarding, defaults, pricing and feedback instead of recreating the agent loop."],
            ["02", "Make the first use economically painless", "Free credits, free model promotions, BYOK and zero-markup inference removed the two biggest trial objections: setup effort and unpredictable cost."],
            ["03", "Turn openness into proof", "Open source is verifiable positioning. GitHub activity, visible code and community contribution produce trust and traffic at the same time."],
            ["04", "Relaunch after meaningful product change", "Kilo did not treat Product Hunt as a one-time ceremony. It returned when the product had evolved from a VS Code extension into a multi-surface platform."],
            ["05", "Publish at the speed of the model market", "Every new model, price shift and benchmark creates an editorial hook. Kilo’s 500-model proposition gives it permission to cover the whole category."],
            ["06", "Capture bottom-of-funnel search", "Comparison, alternative and migration pages meet users precisely when they are considering switching tools. This is acquisition content tied directly to product capability."],
            ["07", "Monetize organizational friction", "The individual product stays free. Paid Teams and Enterprise plans package the governance, analytics, policy and support that become valuable only at scale."],
          ].map(([num, title, body]) => <article key={num}><span>{num}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="section proof-inference report-page" data-reveal>
        <Folio page="11" chapter="Evidence discipline" />
        <SectionHead
          kicker="Evidence discipline"
          title="What is proven, and what remains inference"
          copy="Traffic tools and company claims are useful signals, but a credible case study should not confuse them with first-party retention or revenue data."
        />
        <div className="evidence-table" data-reveal>
          <div className="evidence-row head"><span>Observation</span><span>What it supports</span><span>Confidence</span></div>
          <div className="evidence-row"><span>47.50% direct traffic</span><span>Strong recognition, repeat visits or unattributed product traffic. It does not, by itself, prove retention.</span><b className="high">High on mix</b></div>
          <div className="evidence-row"><span>35.26% organic traffic and rising Ahrefs estimate</span><span>Search is a major acquisition engine; comparison, model and documentation architecture plausibly contribute.</span><b className="high">High</b></div>
          <div className="evidence-row"><span>GitHub is 22% of referral traffic</span><span>Open source participates directly in discovery. It does not quantify how many referred users activate.</span><b className="high">High</b></div>
          <div className="evidence-row"><span>1.66M estimated June visits</span><span>Large web attention in the measured month. It is not the same as monthly active developers.</span><b className="medium">Directional</b></div>
          <div className="evidence-row"><span>3M+ company-reported coders/downloads</span><span>Broad distribution across marketplaces. Kilo itself notes installs are not retention and counters overlap.</span><b className="medium">Company claim</b></div>
          <div className="evidence-row"><span>Paid down while organic rose</span><span>A shift toward earned demand is plausible, but campaign timing and spend allocation are unknown.</span><b className="medium">Inference</b></div>
        </div>
      </section>

      <section className="section kombai report-page" data-reveal>
        <Folio page="12" chapter="Implication for Kombai" />
        <div className="kombai-intro">
          <p className="kicker">Implication for Kombai</p>
          <h2>Copy the mechanism, not the category position.</h2>
          <p>Kilo’s lesson for Kombai is not to become another open-source coding agent. It is to attach a differentiated product promise to workflows the ICP already uses, then make the product’s proof generate its own distribution.</p>
        </div>
        <div className="kombai-actions">
          <article><span>Do</span><h3>Integrate into the existing agent stack</h3><p>Make Kombai callable from Codex, Claude Code and IDE agents so trial requires no workspace switch.</p></article>
          <article><span>Do</span><h3>Turn output quality into public evidence</h3><p>Publish reproducible UI implementation tests, before-and-after diffs and benchmark pages that developers can verify.</p></article>
          <article><span>Avoid</span><h3>Competing on generic agent capability</h3><p>The incumbent agents already own that mental model. Kombai needs a narrow, measurable advantage those agents can invoke, not a replacement chat box.</p></article>
        </div>
      </section>

      <section className="section methodology report-page" id="sources" data-reveal>
        <Folio page="13" chapter="Methodology and sources" />
        <div>
          <p className="kicker">Methodology and sources</p>
          <h2>Built from the supplied market data and current primary sources.</h2>
          <p>The traffic figures are transcribed from six screenshots supplied for this analysis. Similarweb screenshots reflect June 2026 worldwide estimates. Ahrefs reflects the latest visible snapshot and a one-year graph through August 2026. Third-party estimates can differ from Kilo’s analytics.</p>
        </div>
        <ol>
          {sources.map(([name, href], index) => (
            <li key={href}><span>{String(index + 1).padStart(2, "0")}</span><a href={href} target="_blank" rel="noreferrer">{name}</a><b>↗</b></li>
          ))}
        </ol>
      </section>

      <footer>
        <div className="brand"><span className="brand-mark">PFF</span><span>PFF field notes</span></div>
        <p>Research and analysis by Gaurav Bisen · the pff guy · August 2026</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
