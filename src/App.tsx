import { useMemo, useState } from 'react';

type FormData = {
  business: string;
  painPoint: string;
  audience: string;
  goal: string;
  budget: string;
  contact: string;
};

type Report = {
  summary: string;
  recommendations: string[];
  score: number;
};

const initialForm: FormData = {
  business: '',
  painPoint: '',
  audience: '',
  goal: '',
  budget: '',
  contact: ''
};

const steps = [
  'Understand your business challenge',
  'Get AI-based recommendations',
  'Launch faster with better growth plans'
];

const perks = [
  'Smart website strategy for local businesses',
  'Conversion-focused design and messaging',
  'Easy referral partner onboarding'
];

const generateReport = (data: FormData): Report => {
  const score = Math.min(95, 60 + (data.painPoint.length % 10) * 3 + (data.goal.length % 8));

  return {
    summary: `${data.business || 'Your business'} can grow faster by combining a strong website, better customer reach, and AI-based marketing support for ${data.audience || 'the right audience'}.`,
    recommendations: [
      'Launch a modern, mobile-friendly website with clear service pages and WhatsApp conversion.',
      'Use AI-assisted content, SEO, and targeted promotions to improve discovery and trust.',
      `Create a simple funnel for ${data.goal || 'lead generation'} with clear offers, proof, and follow-up.` ,
      'Add referral automation and retention tools to increase recurring revenue and partner success.'
    ],
    score
  };
};

function App() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [report, setReport] = useState<Report | null>(null);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await fetch('http://localhost/backend/submit.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (result.success && result.report) {
        setReport(result.report);
      } else {
        setReport(generateReport(formData));
      }
    } catch (error) {
      console.error('Submission failed:', error);
      setReport(generateReport(formData));
    }
  };

  const isComplete = useMemo(() => {
    return Object.values(formData).every((value) => value.trim() !== '');
  }, [formData]);

  return (
    <div className="page-shell">
      <nav className="topbar">
        <div className="brand">Driven AI</div>
        <div className="nav-links">
          <a href="#assessment">Assessment</a>
          <a href="#pricing">Pricing</a>
          <a href="#referral">Referral</a>
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow">AI-Driven Digital Growth Platform</p>
          <h1>Make your business visible, trusted, and ready to grow.</h1>
          <p className="hero-copy">
            From saree shops to service-based businesses, we help you build websites, attract customers, and grow faster with AI-powered strategy and simple digital tools.
          </p>
          <div className="hero-actions">
            <a href="#assessment" className="btn btn-primary">Start Growth Assessment</a>
            <a href="#pricing" className="btn btn-secondary">View Pricing</a>
          </div>
          <div className="badge-row">
            <span>⚡ Fast setup</span>
            <span>📈 Growth-focused</span>
            <span>💬 WhatsApp ready</span>
          </div>
        </div>

        <div className="hero-card">
          <h3>Why this platform stands out</h3>
          <ul>
            {perks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          <div className="metric-row">
            <div>
              <strong>₹1,000</strong>
              <span>Referral reward</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Support ready</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="card intro-grid">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>A clear path from idea to business growth.</h2>
          </div>
          <div className="step-list">
            {steps.map((step, index) => (
              <div className="step-item" key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="assessment" className="card">
          <div className="section-heading">
            <p className="eyebrow">Business Pain-Point Analysis</p>
            <h2>Share your challenges and receive a customized growth plan.</h2>
          </div>

          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Business name
              <input value={formData.business} onChange={(e) => handleChange('business', e.target.value)} placeholder="e.g. Sri Saree House" />
            </label>
            <label>
              Main challenge
              <input value={formData.painPoint} onChange={(e) => handleChange('painPoint', e.target.value)} placeholder="Low sales, no website, weak social media..." />
            </label>
            <label>
              Target audience
              <input value={formData.audience} onChange={(e) => handleChange('audience', e.target.value)} placeholder="Young women, wedding buyers, local shoppers..." />
            </label>
            <label>
              Main goal
              <input value={formData.goal} onChange={(e) => handleChange('goal', e.target.value)} placeholder="More leads, online orders, branding..." />
            </label>
            <label>
              Budget range
              <input value={formData.budget} onChange={(e) => handleChange('budget', e.target.value)} placeholder="₹15,000 - ₹50,000" />
            </label>
            <label>
              Contact number / WhatsApp
              <input value={formData.contact} onChange={(e) => handleChange('contact', e.target.value)} placeholder="+91 98765 43210" />
            </label>
            <button type="submit" className="btn btn-primary" disabled={!isComplete}>Generate AI Report</button>
          </form>

          {report && (
            <div className="report-card">
              <div className="score-pill">AI Growth Score: {report.score}/100</div>
              <h3>Customized Recommendation</h3>
              <p>{report.summary}</p>
              <ul>
                {report.recommendations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section id="pricing" className="card">
          <div className="section-heading">
            <p className="eyebrow">Transparent Pricing</p>
            <h2>Flexible packages for websites, marketing, and growth support.</h2>
          </div>
          <div className="pricing-grid">
            <article className="pricing-card">
              <h3>Starter</h3>
              <p className="price">₹15,000</p>
              <ul>
                <li>Landing page</li>
                <li>Basic SEO</li>
                <li>WhatsApp contact button</li>
              </ul>
            </article>
            <article className="pricing-card featured">
              <h3>Growth</h3>
              <p className="price">₹35,000</p>
              <ul>
                <li>Full business website</li>
                <li>AI content & ads guidance</li>
                <li>Lead tracking & CRM setup</li>
              </ul>
            </article>
            <article className="pricing-card">
              <h3>Scale</h3>
              <p className="price">₹60,000+</p>
              <ul>
                <li>Advanced marketing plan</li>
                <li>Competitor analysis</li>
                <li>Referral and retention system</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="referral" className="card">
          <div className="section-heading">
            <p className="eyebrow">Referral Partner Program</p>
            <h2>Earn ₹1,000 for every successful sale — no qualification barrier.</h2>
          </div>
          <div className="split-grid">
            <div>
              <h3>Why join?</h3>
              <p>Anyone can join, learn quickly, and start promoting with AI support, guidance, and ready-made sales material.</p>
            </div>
            <div>
              <h3>Partner benefits</h3>
              <ul>
                <li>₹1,000 commission on each successful sale</li>
                <li>AI-powered doubt clearing and guidance</li>
                <li>Instant support through WhatsApp</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <p className="eyebrow">Continuous Improvement</p>
            <h2>We keep your website fresh with trend-based feature upgrades.</h2>
          </div>
          <div className="split-grid">
            <div>
              <h3>Competitor analysis</h3>
              <p>Our AI tracks what competitors are doing and recommends improvements for your website, offers, and messaging.</p>
            </div>
            <div>
              <h3>Feature roadmap</h3>
              <p>We add new features such as chatbots, booking flows, review widgets, offers, and better conversions based on the market.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Ready to grow? Contact us on WhatsApp for instant support and project planning.</p>
        <a href="https://wa.me/919876543210" className="btn btn-primary">Chat on WhatsApp</a>
      </footer>
    </div>
  );
}

export default App;
