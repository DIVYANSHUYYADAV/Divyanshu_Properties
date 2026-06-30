import { motion } from 'framer-motion'
import { SectionHeader } from '../components/SectionHeader'
import FAQAccordion from '../components/FAQAccordion'
import { faqs } from '../data/data'
import { Link } from 'react-router-dom'
import '../components/components.css'

export default function FAQ() {
  return (
    <div className="page-wrapper">
      <section className="page-hero" style={{minHeight:'320px',position:'relative',display:'flex',alignItems:'center',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(135deg,var(--navy),var(--navy-light))'}}></div>
        <div className="container" style={{position:'relative',zIndex:2,padding:'100px 24px 60px'}}>
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <h1 style={{color:'var(--white)',marginBottom:'12px'}}>Frequently Asked <span style={{color:'var(--gold)'}}>Questions</span></h1>
            <p style={{color:'rgba(255,255,255,0.7)',fontSize:'1.05rem',maxWidth:'480px'}}>Find answers to the most common real estate questions. Still need help? Contact us!</p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{maxWidth:'800px'}}>
          <SectionHeader badge="FAQ" title="Common Questions" subtitle="Everything you need to know about buying, renting, and leasing properties." center/>
          <FAQAccordion faqs={faqs}/>
          <div style={{textAlign:'center',marginTop:'48px',padding:'40px',background:'var(--light-grey)',borderRadius:'var(--radius-lg)'}}>
            <h3 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'12px'}}>Still Have Questions?</h3>
            <p style={{color:'var(--text-secondary)',marginBottom:'20px'}}>Our team is available 6 days a week to answer your queries.</p>
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
