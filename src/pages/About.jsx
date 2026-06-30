import { motion } from 'framer-motion'
import { SectionHeader, FadeIn } from '../components/SectionHeader'
import '../components/components.css'
import './About.css'

const values = [
  { icon:'🏆', title:'Integrity', desc:'Transparent dealings with no hidden costs or terms.' },
  { icon:'🤝', title:'Trust', desc:'Every client relationship is built on honesty and respect.' },
  { icon:'🔍', title:'Diligence', desc:'Thorough verification of every property we list.' },
  { icon:'💎', title:'Excellence', desc:'Premium service standards at every touchpoint.' },
  { icon:'🌱', title:'Growth', desc:'We grow only when our clients succeed.' },
  { icon:'❤️', title:'Care', desc:'We treat every client\'s needs as our own.' },
]

const journey = [
  { year:'2015', title:'Founded', desc:'Divyanshu Properties established in Mirzapur with a vision to transform UP real estate.' },
  { year:'2017', title:'Expanded to Varanasi', desc:'Opened our second city office, catering to one of India\'s most spiritual and historic markets.' },
  { year:'2019', title:'500+ Properties Listed', desc:'Crossed the milestone of 500 verified listings across multiple districts.' },
  { year:'2021', title:'Launched Digital Platform', desc:'Went fully online with an advanced property search and management system.' },
  { year:'2023', title:'Pan-UP Presence', desc:'Now operating in 5 major cities with 2000+ happy families served.' },
  { year:'2026', title:'Next Chapter', desc:'Expanding to 10+ cities and introducing NRI property services.' },
]

export default function About() {
  return (
    <div className="page-wrapper">
      {/* Page Hero */}
      <section className="page-hero page-hero--dark">
        <div className="page-hero__bg" style={{backgroundImage:'url(https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&q=80)'}}></div>
        <div className="page-hero__overlay"></div>
        <div className="container page-hero__content">
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <span className="hero__eyebrow">About Us</span>
            <h1 style={{color:'var(--white)',marginTop:'16px',marginBottom:'16px'}}>Our Story of <span style={{color:'var(--gold)'}}>Trust & Excellence</span></h1>
            <p style={{color:'rgba(255,255,255,0.75)',fontSize:'1.1rem',maxWidth:'560px'}}>Over a decade of helping families, investors and businesses find their perfect property across Uttar Pradesh.</p>
          </motion.div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="section">
        <div className="container about-intro">
          <FadeIn direction="left">
            <div className="about-intro__img-wrap">
              <img src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=700&q=80" alt="Office" loading="lazy" className="about-intro__img"/>
              <div className="about-intro__img-badge">
                <div className="about-intro__badge-num">10+</div>
                <div className="about-intro__badge-text">Years of Trust</div>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div>
              <SectionHeader badge="Who We Are" title="Uttar Pradesh's Trusted Property Partner"/>
              <p style={{marginBottom:'16px'}}>Divyanshu Properties is a leading real estate platform founded with a simple but powerful mission — to make property transactions in Uttar Pradesh transparent, seamless, and trustworthy.</p>
              <p style={{marginBottom:'24px'}}>We serve home buyers, investors, tenants, and commercial clients across Mirzapur, Varanasi, Prayagraj, Kanpur, and Lucknow with a portfolio of 500+ verified listings.</p>
              <div className="about-intro__pillars">
                <div className="about-intro__pillar"><span>🎯</span><div><strong>Our Vision</strong><p>To be Uttar Pradesh's most trusted and innovative real estate platform.</p></div></div>
                <div className="about-intro__pillar"><span>🚀</span><div><strong>Our Mission</strong><p>To simplify property buying, selling, and renting through transparency, technology, and trust.</p></div></div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core Values */}
      <section className="section section--grey">
        <div className="container">
          <SectionHeader badge="Core Values" title="Principles That Drive Us" center/>
          <div className="grid-3">
            {values.map((v,i) => (
              <FadeIn key={v.title} delay={i*0.1}>
                <div className="white-card" style={{padding:'32px',textAlign:'center'}}>
                  <div style={{fontSize:'2.4rem',marginBottom:'16px'}}>{v.icon}</div>
                  <h4 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'10px',fontSize:'1.1rem'}}>{v.title}</h4>
                  <p style={{fontSize:'0.88rem',color:'var(--text-secondary)'}}>{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section section--dark">
        <div className="container founder-section">
          <FadeIn direction="left">
            <div className="founder-img-wrap">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80" alt="Divyanshu Yadav" loading="lazy" className="founder-img"/>
              <div className="founder-gold-ring"></div>
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div>
              <span className="badge badge-gold" style={{marginBottom:'16px',display:'inline-block'}}>Founder & CEO</span>
              <h2 style={{color:'var(--white)',marginBottom:'8px'}}>Divyanshu Yadav</h2>
              <div className="gold-line"></div>
              <p style={{color:'rgba(255,255,255,0.75)',marginBottom:'16px',lineHeight:1.8}}>
                A visionary entrepreneur from Mirzapur, Divyanshu Yadav founded Divyanshu Properties with a deeply personal mission — to bring transparency and professionalism to UP's real estate market.
              </p>
              <p style={{color:'rgba(255,255,255,0.75)',marginBottom:'24px',lineHeight:1.8}}>
                With over a decade of experience in property consulting, legal compliance, and market analysis, Divyanshu has built a company that thousands of families trust for the most important transactions of their lives.
              </p>
              <blockquote className="founder-quote">
                "Real estate is not just about property — it's about people, their dreams, and their trust in us to deliver on them."
              </blockquote>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Journey */}
      <section className="section">
        <div className="container">
          <SectionHeader badge="Our Journey" title="A Decade of Growth" subtitle="From a small office in Mirzapur to a pan-UP real estate leader." center/>
          <div className="timeline">
            {journey.map((j,i) => (
              <FadeIn key={j.year} delay={i*0.1}>
                <div className={`timeline-item ${i%2===0 ? 'left' : 'right'}`}>
                  <div className="timeline-content white-card" style={{padding:'24px'}}>
                    <div className="timeline-year">{j.year}</div>
                    <h4 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'8px'}}>{j.title}</h4>
                    <p style={{fontSize:'0.88rem',color:'var(--text-secondary)'}}>{j.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
