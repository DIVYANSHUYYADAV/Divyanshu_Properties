import { motion } from 'framer-motion'
import { SectionHeader, FadeIn } from '../components/SectionHeader'
import TestimonialCard from '../components/TestimonialCard'
import { testimonials } from '../data/data'
import '../components/components.css'
import './About.css'

export default function Testimonials() {
  return (
    <div className="page-wrapper">
      <section className="section section--dark" style={{paddingTop:'120px'}}>
        <div className="container">
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}} style={{textAlign:'center',marginBottom:'16px'}}>
            <h1 style={{color:'var(--white)',marginBottom:'16px'}}>Client <span style={{color:'var(--gold)'}}>Testimonials</span></h1>
            <p style={{color:'rgba(255,255,255,0.7)',maxWidth:'520px',margin:'0 auto',fontSize:'1.05rem'}}>Real stories from real families who found their dream properties with Divyanshu Properties.</p>
            <div className="gold-line gold-line--center" style={{marginTop:'24px'}}></div>
          </motion.div>
          <div className="grid-4" style={{marginTop:'48px'}}>
            {testimonials.map((t,i) => (
              <FadeIn key={t.id} delay={i*0.1}>
                <TestimonialCard t={t}/>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{textAlign:'center'}}>
          <SectionHeader badge="Our Promise" title="4.9/5 Average Rating" subtitle="Based on feedback from 2000+ verified clients across all 5 cities." center/>
          <div style={{display:'flex',justifyContent:'center',gap:'48px',flexWrap:'wrap',marginTop:'16px'}}>
            {[['2000+','Happy Clients'],['98%','Satisfaction Rate'],['500+','Properties Sold'],['5','Star Cities']].map(([num,lab]) => (
              <div key={lab} style={{textAlign:'center'}}>
                <div style={{fontSize:'2.5rem',fontWeight:900,color:'var(--gold)',fontFamily:'var(--font-heading)'}}>{num}</div>
                <div style={{fontSize:'0.88rem',color:'var(--text-secondary)',marginTop:'4px'}}>{lab}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
