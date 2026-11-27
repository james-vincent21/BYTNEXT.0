import Image from "next/image";
import {
  LuArrowUpRight as ArrowUpRight,
  LuBrainCircuit as BrainCircuit,
  LuCode as Code2,
  LuGlobe as Globe2,
  LuHardDrive as HardDrive,
  LuMessageCircle as MessageCircle,
  LuSearch as Search,
  LuRocket as Rocket,
  LuServer as Server,
} from "react-icons/lu";
import { TbSatellite as Satellite } from "react-icons/tb";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import PhoneDemo from "./components/PhoneDemo";
import ProxyPreview from "./components/ProxyPreview";
import { ContactSection, NewsletterForm } from "./components/ContactForms";
import ReviewsSection from "./components/ReviewsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import CompanyLogos from "./components/CompanyLogos";
import CountUp from "./components/CountUp";
import AuthModal from "./components/AuthModal";

const navigation = [
  { label: "Services", links: [["VPS", "#vps"], ["Proxy", "#proxy"], ["Software", "#software"], ["Dedicated Server", "#dedicated-server"], ["AI / ML", "#ai-ml"]] },
  { label: "Partnerships", links: [["Our partners", "#partners"], ["Partner with BytNext", "mailto:hello@bytnext.com?subject=Partnership%20enquiry"]] },
  { label: "Showcase", links: [["Software projects", "#software-showcase"], ["Infrastructure", "#infrastructure-showcase"], ["AI solutions", "#ai-showcase"]] },
  { label: "Pricing", links: [["VPS pricing", "#vps-pricing"], ["Proxy pricing", "#proxy-pricing"], ["Dedicated servers", "#server-pricing"]] },
  { label: "Experts", links: [["Cloud experts", "#cloud-experts"], ["AI engineers", "#ai-experts"], ["Talk to an expert", "mailto:hello@bytnext.com"]] },
  { label: "About", links: [["Our company", "#about"], ["Our approach", "#approach"], ["Contact", "mailto:hello@bytnext.com"]] },
  { label: "Blog", href: "/blog", links: [] },
];

const services = [
  { label: "VPS", href: "#vps", description: "Fast, scalable cloud compute.", Icon: Server, position: "orbit-vps" },
  { label: "Proxy", href: "#proxy", description: "The web, on your terms.", Icon: Globe2, position: "orbit-proxy" },
  { label: "Software", href: "#software", description: "Built around your business.", Icon: Code2, position: "orbit-software" },
  { label: "Dedicated Server", href: "#dedicated-server", description: "Dedicated power. Full control.", Icon: HardDrive, position: "orbit-dedicated" },
  { label: "AI / ML", href: "#ai-ml", description: "Intelligence put to work.", Icon: BrainCircuit, position: "orbit-ai" },
];

export default function Home() {
  return (
    <>
    <main className="hero-shell relative isolate flex min-h-screen flex-col overflow-hidden bg-black text-white">
      <div aria-hidden="true" className="hero-earth" />
      <div className="service-orbit" role="group" aria-label="BytNext services">
        <div aria-hidden="true" className="orbit-ring orbit-ring-outer" />
        <div aria-hidden="true" className="orbit-ring orbit-ring-inner" />
        <svg aria-hidden="true" className="network-lines" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path className="network-route" d="M500 30 C510 160 630 230 675 400 S695 520 600 600 S530 825 510 975 C370 900 210 690 80 500 C190 335 370 180 500 30Z" />
          <path className="network-flow network-flow-one" d="M500 30 C510 160 630 230 675 400 S695 520 600 600 S530 825 510 975 C370 900 210 690 80 500 C190 335 370 180 500 30Z" />
          <path className="network-flow network-flow-two" d="M500 30 C510 160 630 230 675 400 S695 520 600 600 S530 825 510 975 C370 900 210 690 80 500 C190 335 370 180 500 30Z" />
        </svg>
        {["satellite-track-one", "satellite-track-two", "satellite-track-three"].map((track) => (
          <div aria-hidden="true" className={`satellite-track ${track}`} key={track}>
            <span className="satellite-mark"><Satellite /></span>
          </div>
        ))}
        {services.map(({ label, href, Icon, position }) => (
          <a href={href} className={`orbit-service ${position}`} key={label}>
            <span className="orbit-service-icon"><Icon aria-hidden="true" /></span><span>{label}</span>
          </a>
        ))}
      </div>
      <header className="hero-nav relative z-10 mx-auto flex w-full items-center justify-between border-b border-white/15">
        <a href="#top" className="brand" aria-label="BytNext home">BytNext</a>
        <nav aria-label="Main navigation" className="hero-menu hidden items-center xl:flex">
          {navigation.map(({ label, links }) => (
            label === "Blog" ? <a className="nav-link" href="/blog" key={label}>{label}</a> :
            <div className="menu-item" key={label}>
              <button className="nav-link" type="button" aria-haspopup="true">{label}</button>
              <div className="dropdown" role="menu">
                {links.map(([title, href]) => <a href={href} role="menuitem" key={title}>{title}</a>)}
              </div>
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <AuthModal />
          <a href="mailto:hello@bytnext.com" className="talk-link">
            <span>Let’s talk</span><span className="cta-icon-badge cta-icon-badge-dark"><MessageCircle aria-hidden="true" className="cta-icon" strokeWidth={1.7} /></span>
          </a>
        </div>
      </header>
      <details className="mobile-services relative z-10 xl:hidden">
        <summary>Explore services <span aria-hidden="true">＋</span></summary>
        <div className="mobile-services-panel">
          {navigation.map(({ label, links }) => (
            <div className="mobile-service-group" key={label}>
              {label === "Blog" ? <p><a href="/blog" className="mobile-blog-link">{label}</a></p> : <p>{label}</p>}
              {links.map(([title, href]) => <a href={href} key={title}>{title}</a>)}
            </div>
          ))}
        </div>
      </details>

      <section id="top" className="hero-content relative z-[1] mx-auto flex w-full flex-1 flex-col">
        <p className="hero-stats"><span><CountUp value={120} className="hero-stat-count" /> satisfied clients</span><i>/</i><span><CountUp value={250} className="hero-stat-count" /> total reviews</span><i>/</i><span><CountUp value={80} className="hero-stat-count" /> solutions provided</span></p>
        <p className="hero-kicker">INFRASTRUCTURE <span>/</span> SOFTWARE <span>/</span> AI &amp; ML</p>
        <h1>Make your<br />next move.</h1>
        <p className="hero-copy">VPS, proxies, dedicated servers,<br className="hidden sm:block" /> custom software, and AI / ML.<br className="hidden sm:block" /> Built to move your business forward.</p>
        <div className="service-chips" aria-label="Our services">
          {services.map(({ label, href }) => <a href={href} key={label}>{label}</a>)}
        </div>
        <div className="hero-actions">
          <a href="#services" className="solution-link"><span>Find your solution</span><span className="cta-icon-badge cta-icon-badge-light"><Search aria-hidden="true" className="cta-icon" strokeWidth={1.7} /></span></a>
          <a href="#proxies" className="explore-link"><span>Explore proxy plans</span><span className="cta-icon-badge cta-icon-badge-outline"><Globe2 aria-hidden="true" className="cta-icon" strokeWidth={1.7} /></span></a>
        </div>
      </section>

      <section className="service-strip" aria-label="Explore our services">
        {services.map(({ label, href, description }, index) => (
          <a className="service-card" href={href} key={label}>
            <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="service-card-copy"><span className="service-card-title">{label === "AI / ML" ? "AI / ML SOLUTIONS" : label === "Proxy" ? "PROXY ACCESS" : label === "VPS" ? "VPS HOSTING" : label === "Software" ? "SOFTWARE SOLUTIONS" : "DEDICATED SERVERS"}</span><span className="service-card-description">{description}</span></span>
            <ArrowUpRight aria-hidden="true" className="service-card-arrow" />
          </a>
        ))}
      </section>
    </main>
    <section className="advantage-section" id="advantage">
      <div className="advantage-intro">
        <div className="advantage-side">
          <p className="advantage-kicker">THE BYTNEXT ADVANTAGE</p>
          <aside className="advantage-stack" aria-label="One team across your technology stack">
            <p className="stack-eyebrow">ONE TEAM / FULL STACK</p>
            <div className="stack-item">
              <span className="stack-icon"><Code2 aria-hidden="true" /></span>
              <span><strong>Build</strong><small>Custom software &amp; applications</small></span>
            </div>
            <div className="stack-item">
              <span className="stack-icon"><Server aria-hidden="true" /></span>
              <span><strong>Infrastructure</strong><small>VPS, proxies &amp; dedicated servers</small></span>
            </div>
            <div className="stack-item">
              <span className="stack-icon"><Rocket aria-hidden="true" /></span>
              <span><strong>Launch &amp; scale</strong><small>Hosting, deployment &amp; AI / ML</small></span>
            </div>
          </aside>
        </div>
        <div className="advantage-intro-copy">
          <h2>One partner.<br />From idea to deployment.</h2>
          <p>Build it, host it, and take it live with one team. BytNext brings custom software, VPS, proxies, dedicated servers, and AI / ML together—from your first line of code to launch and beyond.</p>
          <div className="advantage-journey" aria-label="From code to deployment: software, laptop, VPS, servers, hosting">
            <svg className="journey-definitions" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <symbol id="journey-code" viewBox="0 0 140 100">
                <path d="m27 23 49-15 44 17-50 17z" fill="#dce8f2"/><path d="m70 42 50-17v45L70 87z" fill="#b9cbdc"/><path d="M27 23v45l43 19V42z" fill="#eef3f7"/>
                <path d="m39 33 29-9m-28 18 29-9m12 21 24-8m-24 17 24-8" stroke="#3277b3" strokeWidth="3" strokeLinecap="round"/><path d="m47 55 8 4-8 3m15 3 9 4" fill="none" stroke="#62a67a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="m26 23 50-15 44 17-50 17z" fill="none" stroke="#829bad" strokeWidth="1.5"/>
              </symbol>
              <symbol id="journey-laptop" viewBox="0 0 140 100">
                <path d="M36 15h69a5 5 0 0 1 5 5v46H31V20a5 5 0 0 1 5-5" fill="#202c38" stroke="#6e7e8d" strokeWidth="2"/><path d="M38 22h65v37H38z" fill="#f7fafc"/><path d="M48 32h20m-20 7h33m-33 7h16m-16 7h28" stroke="#6d8aa3" strokeWidth="3" strokeLinecap="round"/><circle cx="94" cy="33" r="4" fill="#62a67a"/>
                <path d="M22 69h96l10 10c1 2 0 4-3 4H15c-3 0-4-2-2-4z" fill="#c1cbd3" stroke="#87949f" strokeWidth="1.5"/><path d="M54 72h31l-3 5H57z" fill="#8c9ba6"/>
              </symbol>
              <symbol id="journey-vps" viewBox="0 0 140 100">
                <path d="m25 29 42-17 47 17-44 18z" fill="#d5e7f5" stroke="#85a7c1" strokeWidth="1.5"/><path d="M25 29v43l45 17V47z" fill="#eef4f8" stroke="#9bb5c8" strokeWidth="1.5"/><path d="M70 47v42l44-18V29z" fill="#a9c5da" stroke="#85a7c1" strokeWidth="1.5"/>
                <path d="m39 35 29-12m-28 21 28-12m-28 21 28-12" stroke="#397cad" strokeWidth="3" strokeLinecap="round"/><circle cx="91" cy="40" r="3" fill="#69a978"/><circle cx="101" cy="36" r="3" fill="#69a978"/><path d="M86 54v18m10-22v18m10-22v18" stroke="#f8fbfd" strokeWidth="2"/>
              </symbol>
              <symbol id="journey-server" viewBox="0 0 140 100">
                <path d="m38 17 53-9 22 12-53 11z" fill="#d6dde2" stroke="#8e9aa4" strokeWidth="1.5"/><path d="M60 31v56l53-11V20z" fill="#4b5965" stroke="#28343e" strokeWidth="1.5"/><path d="M38 17v56l22 14V31z" fill="#222e38" stroke="#34424d" strokeWidth="1.5"/>
                <path d="m44 29 12 7v9l-12-7zm0 18 12 7v9l-12-7zm0 18 12 7v7l-12-7z" fill="#667784"/>
                <path d="m68 39 37-7m-37 17 37-7m-37 17 37-7m-37 17 37-7" stroke="#9cadb8" strokeWidth="2" strokeLinecap="round"/><circle cx="99" cy="40" r="2.5" fill="#72bf87"/><circle cx="99" cy="58" r="2.5" fill="#e3b66c"/>
              </symbol>
              <symbol id="journey-hosting" viewBox="0 0 140 100">
                <path d="M37 65h64a16 16 0 0 0 0-32 25 25 0 0 0-48-3 18 18 0 0 0-16 35" fill="#e8f1f7" stroke="#89a9c1" strokeWidth="2"/><path d="M70 49v34m-17-17 17-17 17 17" fill="none" stroke="#397cad" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M39 84h62" stroke="#b9cbd8" strokeWidth="2" strokeLinecap="round"/><circle cx="70" cy="84" r="4" fill="#69a978"/>
              </symbol>
            </svg>
            <div className="journey-track">
              {[
                ["CODE", "journey-code"],
                ["BUILD", "journey-laptop"],
                ["VPS", "journey-vps"],
                ["SERVERS", "journey-server"],
                ["DEPLOY", "journey-hosting"],
              ].map(([label, icon], index) => (
                <div className="journey-step" key={label}>
                  <span className="journey-number">0{index + 1}</span>
                  <svg className="journey-art" aria-hidden="true"><use href={`#${icon}`} /></svg>
                  <span className="journey-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="software-feature" id="software">
        <div className="software-feature-copy">
          <p className="feature-eyebrow">01 / SOFTWARE SOLUTIONS</p>
          <h2>Your vision.<br />Built to work.</h2>
          <p className="feature-description">From customer-facing products to the systems behind your business. We design and build software around the way you need to work.</p>
          <a className="discuss-project" href="mailto:hello@bytnext.com?subject=Software%20project">
            Discuss your project <ArrowUpRight aria-hidden="true" />
          </a>
          <div className="software-capabilities">
            {[
              "Web & mobile applications",
              "Business software & platforms",
              "APIs & system integrations",
            ].map((item) => <a href="mailto:hello@bytnext.com?subject=Software%20project" key={item}>{item}<ArrowUpRight aria-hidden="true" /></a>)}
          </div>
        </div>

        <div className="product-showcase">
          <p className="showcase-label">FINTECH DASHBOARD / DEMO DATA</p>
          <div className="dashboard-mock">
            <aside className="dashboard-sidebar">
              <strong>BytNext</strong>
              <span className="dashboard-nav-caption">FINANCE</span>
              <span className="dashboard-nav-active">Overview</span>
              <span>Transactions</span><span>Payments</span><span>Reports</span>
              <small>Business account</small>
            </aside>
            <div className="dashboard-main">
              <div className="dashboard-breadcrumb">Workspace <span>/</span> Fintech overview</div>
              <div className="dashboard-body">
                <div className="finance-heading">
                  <div><h3>Fintech overview</h3><p className="dashboard-subtitle">Your money, moving clearly.</p></div>
                  <span className="finance-period">Last 30 days</span>
                </div>
                <div className="finance-balance"><span>AVAILABLE BALANCE</span><strong>$248,650.80</strong><small>↗ 8.4% <span>vs last month</span></small></div>
                <div className="finance-content">
                  <div className="finance-chart-card">
                    <div className="finance-chart-heading"><strong>Cash flow</strong><span>USD</span></div>
                    <svg className="fintech-chart" viewBox="0 0 520 150" preserveAspectRatio="none" aria-label="Demo cash flow chart trending upward">
                      <defs><linearGradient id="cash-flow-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#70a895" stopOpacity=".28"/><stop offset="1" stopColor="#70a895" stopOpacity="0"/></linearGradient></defs>
                      <path className="chart-gridline" d="M0 24H520M0 62H520M0 100H520M0 138H520"/>
                      <path className="chart-area" d="M0 116C34 110 40 91 76 98S119 105 150 80 195 87 222 73 267 85 299 57 343 72 369 50 409 61 440 30 488 42 520 14V150H0Z"/>
                      <path className="chart-line" d="M0 116C34 110 40 91 76 98S119 105 150 80 195 87 222 73 267 85 299 57 343 72 369 50 409 61 440 30 488 42 520 14"/>
                      <circle className="chart-point" cx="440" cy="30" r="4"/>
                    </svg>
                    <div className="chart-months"><span>01 JUN</span><span>08 JUN</span><span>15 JUN</span><span>22 JUN</span><span>30 JUN</span></div>
                  </div>
                  <div className="finance-metrics">
                    <div><span>INCOME</span><strong>$32.4k</strong><small>+12.6%</small></div>
                    <div><span>EXPENSES</span><strong>$18.7k</strong><small>−3.2%</small></div>
                  </div>
                </div>
                <div className="finance-transactions-heading"><strong>Recent transactions</strong><span>View all</span></div>
                {[
                  ["Customer payment", "+$2,450.00", "CP"],
                  ["Cloud infrastructure", "−$840.00", "CI"],
                ].map(([name, amount, initials]) => <div className="transaction-row" key={name}><span className="transaction-avatar">{initials}</span><span className="transaction-name">{name}</span><strong className={amount.startsWith("+") ? "positive-amount" : ""}>{amount}</strong></div>)}
              </div>
            </div>
          </div>

          <PhoneDemo />
          <p className="showcase-caption">ILLUSTRATIVE PRODUCT INTERFACE</p>
        </div>
      </div>
    </section>
    <section className="proxy-section" id="proxy">
      <p className="proxy-eyebrow">02 / PROXY ACCESS</p>
      <div className="proxy-intro">
        <h2>The access you need.<br />The control you want.</h2>
        <p>Residential and datacenter IPs for market research, ad verification, and dependable public-web data collection.</p>
      </div>
      <div className="proxy-partners" id="partners">
        <p>Our partners</p>
        <div className="proxy-partner-logos">
          <Image src="/partners/dataimpulse.png" alt="DataImpulse" width={250} height={52} />
          <Image src="/partners/idokan.png" alt="iDokon" width={866} height={288} />
        </div>
      </div>
      <div className="proxy-content">
        <div className="proxy-options">
          <article className="proxy-option">
            <span className="proxy-option-number">01</span>
            <div><h3>Residential proxies</h3><p>Location-aware IP access for market research, localization, and ad verification.</p></div>
          </article>
          <article className="proxy-option">
            <span className="proxy-option-number">02</span>
            <div><h3>Datacenter proxies</h3><p>Fast, consistent connections for repeatable public-web data workflows.</p></div>
          </article>
          <div className="proxy-actions">
            <a className="proxy-buy-link" href="mailto:hello@bytnext.com?subject=Proxy%20access">Explore proxy access <ArrowUpRight aria-hidden="true" /></a>
            <a className="proxy-help-link" href="mailto:hello@bytnext.com?subject=Proxy%20recommendation">Need help choosing?</a>
          </div>
        </div>
        <ProxyPreview />
      </div>
      <div className="proxy-footer"><span>BUILT FOR LEGITIMATE WORKFLOWS</span><div><span>Market research</span><i>/</i><span>Ad verification</span><i>/</i><span>Public web data</span></div></div>
    </section>
    <section className="ai-section" id="ai-ml">
      <p className="ai-eyebrow">03 / AI &amp; MACHINE LEARNING</p>
      <div className="ai-layout">
        <div className="ai-workflow" role="group" aria-label="AI solution workflow: connect business knowledge, build intelligence, deliver outcomes">
          <p className="ai-workflow-caption">FROM BUSINESS KNOWLEDGE TO BUSINESS VALUE</p>
          <div className="ai-flow-line" aria-hidden="true"><span /></div>
          <div className="ai-flow-steps">
            <article className="ai-flow-card">
              <span className="ai-flow-number">01</span><div><small>CONNECT</small><h3>Your knowledge.</h3><p>Documents · Data · Business systems</p></div><Code2 aria-hidden="true" />
            </article>
            <article className="ai-flow-card">
              <span className="ai-flow-number">02</span><div><small>DESIGN</small><h3>The right intelligence.</h3><p>AI agents · ML models · Language models</p></div><BrainCircuit aria-hidden="true" />
            </article>
            <article className="ai-flow-card">
              <span className="ai-flow-number">03</span><div><small>DELIVER</small><h3>Useful outcomes.</h3><p>Answers · Insights · Automated workflows</p></div><Rocket aria-hidden="true" />
            </article>
          </div>
          <p className="ai-workflow-foot">YOUR CHALLENGE. THE RIGHT MODEL. A MEASURABLE GOAL.</p>
        </div>
        <div className="ai-copy">
          <h2>Intelligence.<br />With purpose.</h2>
          <p>Turn your business knowledge into better decisions and useful action. We build practical AI and machine learning solutions around your data, systems, and goals.</p>
          <a className="ai-cta" href="mailto:hello@bytnext.com?subject=AI%20and%20ML%20solutions">Explore AI solutions <ArrowUpRight aria-hidden="true" /></a>
          <div className="ai-capabilities">
            {["AI agents & workflow automation", "Machine learning & predictive insights", "LLM integration & knowledge systems"].map((item) => <a href="mailto:hello@bytnext.com?subject=AI%20and%20ML%20solutions" key={item}>{item}<ArrowUpRight aria-hidden="true" /></a>)}
          </div>
        </div>
      </div>
    </section>
    <section className="approach-section" id="approach">
      <p className="approach-eyebrow">04 / OUR APPROACH</p>
      <div className="approach-heading">
        <h2>Clear thinking.<br />Built to deliver.</h2>
        <p>One team from first conversation to launch and beyond. A clear process keeps every software, infrastructure, proxy, and AI project moving in the right direction.</p>
      </div>
      <div className="approach-steps">
        {[
          ["Understand", "We learn your goals, constraints, and what success needs to look like."],
          ["Plan", "We shape the right solution, stack, and delivery path before building."],
          ["Build", "We work in focused stages, sharing progress and gathering feedback."],
          ["Launch & grow", "We deploy, support your team, and adapt as your needs evolve."],
        ].map(([title, description], index) => <article className="approach-step" key={title}><span>0{index + 1}</span><div className="approach-step-mark" aria-hidden="true"><i /></div><h3>{title}</h3><p>{description}</p></article>)}
      </div>
    </section>
    <CompanyLogos />
    <TestimonialsSection />
    <ReviewsSection />
    <ContactSection />
    <footer className="site-footer" id="contact">
      <div className="footer-cta">
        <p className="footer-eyebrow">MAKE YOUR NEXT MOVE</p>
        <div className="footer-cta-grid">
          <h2>Your next move.<br />Made possible.</h2>
          <div className="footer-contact">
            <p>A software idea. An AI opportunity.<br />A better way to connect.<br />Let’s move it forward.</p>
            <a className="footer-contact-link" href="mailto:hello@bytnext.com?subject=Start%20a%20conversation">Start a conversation <ArrowUpRight aria-hidden="true" /></a>
            <a className="footer-proxy-link" href="#proxy">Looking for proxies? Explore proxy access <ArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="footer-main">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#top">BytNext</a>
          <p>Software. Proxies. Intelligence.<br />Built around what’s next.</p>
          <a className="footer-email" href="mailto:hello@bytnext.com">hello@bytnext.com</a>
        </div>
        <nav className="footer-nav" aria-label="Footer solutions">
          <p>OUR SOLUTIONS</p>
          <a href="#software">Software solutions</a><a href="#proxy">Proxy access</a><a href="#ai-ml">AI &amp; machine learning</a>
        </nav>
        <nav className="footer-nav" aria-label="About BytNext">
          <p>BYTNEXT</p>
          <a href="#approach">Our approach</a><a href="mailto:hello@bytnext.com?subject=Start%20a%20project">Start a project</a><a href="#proxy">Explore proxies</a>
        </nav>
        <div className="footer-socials">
          <p>FOLLOW BYTNEXT</p>
          <div>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF aria-hidden="true" /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram aria-hidden="true" /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"><FaXTwitter aria-hidden="true" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="footer-subscribe-row"><div><p>STAY IN THE LOOP</p><span>News and ideas from BytNext, occasionally.</span></div><NewsletterForm /></div>
      <div className="footer-bottom"><span>© 2026 BytNext. All rights reserved.</span><span>YOUR AMBITION. OUR NEXT.</span></div>
    </footer>
    </>
  );
}
