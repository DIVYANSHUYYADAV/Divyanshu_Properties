import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, CheckCircle, ArrowRight } from 'lucide-react'
import { SectionHeader, FadeIn } from '../components/SectionHeader'
import PropertyCard from '../components/PropertyCard'
import { properties } from '../data/properties'
import { cityData } from '../data/data'
import '../components/components.css'
import './About.css'

export default function CityPage() {
  const { citySlug } = useParams()
  const city = cityData[citySlug]
  const cityProps = properties.filter(p => p.city?.toLowerCase() === city?.name?.toLowerCase())

  if (!city) return (
    <div className="page-wrapper" style={{textAlign:'center',padding:'120px 24px'}}>
      <h2>City not found</h2>
      <Link to="/properties" className="btn btn-primary" style={{marginTop:'20px'}}>View All Properties</Link>
    </div>
  )

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="page-hero" style={{minHeight:'500px'}}>
        <div className="page-hero__bg" style={{backgroundImage:`url(${city.heroImg})`}}></div>
        <div className="page-hero__overlay"></div>
        <div className="container page-hero__content" style={{paddingBottom:'80px'}}>
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <span className="badge badge-gold" style={{marginBottom:'16px',display:'inline-flex',alignItems:'center',gap:'6px'}}><MapPin size={14}/>{city.name}, Uttar Pradesh</span>
            <h1 style={{color:'var(--white)',marginBottom:'12px'}}>Properties in<br/><span style={{color:'var(--gold)'}}>{city.name}</span></h1>
            <p style={{color:'rgba(255,255,255,0.8)',fontSize:'1.1rem',maxWidth:'520px'}}>{city.tagline}</p>
          </motion.div>
        </div>
      </section>

      {/* Description + Highlights */}
      <section className="section">
        <div className="container" style={{display:'grid',gridTemplateColumns:'1.2fr 1fr',gap:'64px',alignItems:'start'}}>
          <FadeIn direction="left">
            <SectionHeader badge="About the City" title={`Why Invest in ${city.name}?`}/>
            <p style={{lineHeight:1.8,marginBottom:'24px'}}>{city.desc}</p>
            <p style={{lineHeight:1.8,marginBottom:'32px',padding:'20px',background:'rgba(201,168,76,0.08)',borderLeft:'4px solid var(--gold)',borderRadius:'0 var(--radius-sm) var(--radius-sm) 0',color:'var(--text-secondary)',fontSize:'0.93rem'}}>{city.investment}</p>
            <h4 style={{fontFamily:'var(--font-heading)',marginBottom:'16px',color:'var(--navy)'}}>Key Amenities</h4>
            <div style={{display:'flex',flexWrap:'wrap',gap:'10px'}}>
              {city.amenities.map(a => (
                <span key={a} style={{padding:'8px 16px',background:'var(--light-grey)',borderRadius:'50px',fontSize:'0.85rem',color:'var(--text-secondary)',fontWeight:500}}>{a}</span>
              ))}
            </div>
          </FadeIn>
          <FadeIn direction="right" delay={0.2}>
            <div className="white-card" style={{padding:'32px'}}>
              <h4 style={{fontFamily:'var(--font-heading)',marginBottom:'20px',color:'var(--navy)'}}>Investment Highlights</h4>
              {city.highlights.map((h,i) => (
                <div key={i} style={{display:'flex',alignItems:'center',gap:'12px',padding:'12px 0',borderBottom:'1px solid var(--light-grey)'}}>
                  <CheckCircle size={18} style={{color:'var(--gold)',flexShrink:0}}/>
                  <span style={{fontSize:'0.92rem',color:'var(--text-secondary)',fontWeight:500}}>{h}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Listings */}
      <section className="section section--grey">
        <div className="container">
          <SectionHeader badge={`${city.name} Listings`} title={`Featured Properties in ${city.name}`} subtitle={`${cityProps.length} verified properties available.`} center/>
          <div className="grid-3">
            {cityProps.map(p => <PropertyCard key={p.id} property={p}/>)}
          </div>
          {cityProps.length === 0 && (
            <div style={{textAlign:'center',padding:'60px'}}>
              <p>No listings yet for this city. Check back soon!</p>
              <Link to="/properties" className="btn btn-primary" style={{marginTop:'20px'}}>View All Properties</Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Interested in {city.name} Properties?</h2>
            <p className="cta-banner__sub">Our local experts are ready to help you find the perfect property.</p>
          </div>
          <div className="cta-banner__btns">
            <Link to="/contact" className="btn btn-primary">Contact Us <ArrowRight size={18}/></Link>
            <Link to="/properties" className="btn btn-secondary">All Properties</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
