import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SectionHeader, FadeIn } from '../components/SectionHeader'
import { services } from '../data/data'
import '../components/components.css'
import './About.css'

const icons = ['🏠','💰','🔑','📄','📈','💬','⚖️','🏦','📋']

export default function Services() {
  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero__bg" style={{backgroundImage:'url(https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1400&q=80)'}}></div>
        <div className="page-hero__overlay"></div>
        <div className="container page-hero__content">
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <h1 style={{color:'var(--white)',marginBottom:'12px'}}>Our <span style={{color:'var(--gold)'}}>Services</span></h1>
            <p style={{color:'rgba(255,255,255,0.75)',fontSize:'1.05rem',maxWidth:'520px'}}>End-to-end real estate solutions designed to make every transaction smooth, transparent, and rewarding.</p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader badge="What We Offer" title="Complete Property Solutions" subtitle="From your first inquiry to the final handover — we handle everything." center/>
          <div className="grid-3">
            {services.map((s,i) => (
              <FadeIn key={s.id} delay={i*0.08}>
                <div className="white-card" style={{padding:'36px',textAlign:'center'}}>
                  <div style={{fontSize:'3rem',marginBottom:'20px'}}>{icons[i]}</div>
                  <h3 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'12px',fontSize:'1.15rem'}}>{s.title}</h3>
                  <p style={{fontSize:'0.9rem',color:'var(--text-secondary)',lineHeight:1.7}}>{s.desc}</p>
                  <Link to="/contact" className="btn btn-outline btn-sm" style={{marginTop:'24px'}}>Get Started</Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Need a Consultation?</h2>
            <p className="cta-banner__sub">Our experts provide free initial consultations for all property needs.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Book Free Consultation</Link>
        </div>
      </section>
    </div>
  )
}
