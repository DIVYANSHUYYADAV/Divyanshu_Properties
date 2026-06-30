import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Search, MapPin, Home as HomeIcon, Building2, TrendingUp, ChevronRight, ArrowRight, Phone } from 'lucide-react'
import { useState } from 'react'
import { SectionHeader, FadeIn } from '../components/SectionHeader'
import PropertyCard from '../components/PropertyCard'
import TestimonialCard from '../components/TestimonialCard'
import { properties } from '../data/properties'
import { testimonials, stats, whyUs, cityData, services } from '../data/data'
import '../components/components.css'
import './Home.css'

const heroImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=85',
  'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=85',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=85',
]

const iconMap = { Home:HomeIcon, Building2, TrendingUp }

export default function Home() {
  const [heroIdx] = useState(0)
  const [searchCity, setSearchCity] = useState('')
  const [searchType, setSearchType] = useState('')
  const [searchAvail, setSearchAvail] = useState('')
  const featured = properties.slice(0, 6)
  const recent = properties.slice(6, 12)
  const luxury = properties.filter(p => p.type === 'Luxury Apartment' || p.type === 'Villa').slice(0,4)

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" style={{ backgroundImage:`url(${heroImages[heroIdx]})` }}></div>
        <div className="hero__overlay"></div>
        <div className="container hero__content">
          <motion.div initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:0.9}}>
            <span className="hero__eyebrow">✦ Uttar Pradesh's Premium Real Estate Platform</span>
            <h1 className="hero__title">Building Trust,<br/><span className="hero__title-gold">Delivering Dreams.</span></h1>
            <p className="hero__sub">Discover verified, premium properties across Mirzapur, Varanasi, Prayagraj, Kanpur & Lucknow.</p>
            <div className="hero__ctas">
              <Link to="/properties" className="btn btn-primary">Explore Properties <ArrowRight size={18}/></Link>
              <a href="https://wa.me/918881784090?text=Hi%20Divyanshu%2C%20I%20want%20to%20talk%20to%20an%20expert%20about%20a%20property." target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Talk to an Expert <Phone size={18}/></a>
            </div>
          </motion.div>

          {/* Search Bar */}
          <motion.div className="hero__search" initial={{opacity:0,y:50}} animate={{opacity:1,y:0}} transition={{duration:0.9,delay:0.3}}>
            <div className="hero__search-group">
              <label>City</label>
              <select value={searchCity} onChange={e=>setSearchCity(e.target.value)}>
                <option value="">All Cities</option>
                {['Mirzapur','Varanasi','Prayagraj','Kanpur','Lucknow'].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="hero__search-group">
              <label>Property Type</label>
              <select value={searchType} onChange={e=>setSearchType(e.target.value)}>
                <option value="">Any Type</option>
                {['Villa','Bungalow','Studio Apartment','2 BHK','3 BHK','5 BHK','Luxury Apartment'].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="hero__search-group">
              <label>Looking to</label>
              <select value={searchAvail} onChange={e=>setSearchAvail(e.target.value)}>
                <option value="">Buy / Rent / Lease</option>
                {['Buy','Rent','Lease'].map(a=><option key={a}>{a}</option>)}
              </select>
            </div>
            <Link to={`/properties?city=${searchCity}&type=${searchType}&avail=${searchAvail}`} className="hero__search-btn">
              <Search size={20}/> Search
            </Link>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar">
        <div className="container stats-bar__grid">
          {stats.map((s,i) => (
            <FadeIn key={i} delay={i*0.1}>
              <div className="stats-bar__item">
                <div className="stats-bar__value">{s.value}</div>
                <div className="stats-bar__label">{s.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="section">
        <div className="container">
          <SectionHeader badge="Featured Listings" title="Premium Properties" subtitle="Handpicked verified listings across Uttar Pradesh's finest addresses." center />
          <div className="grid-3">
            {featured.map(p => <PropertyCard key={p.id} property={p}/>)}
          </div>
          <div style={{textAlign:'center',marginTop:'40px'}}>
            <Link to="/properties" className="btn btn-outline">View All Properties <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeader badge="Why Choose Us" title="The Divyanshu Difference" subtitle="We combine local expertise with modern technology to deliver an unmatched property experience." center light/>
          <div className="grid-4">
            {whyUs.map((w,i) => (
              <FadeIn key={w.icon} delay={i*0.08}>
                <div className="why-card glass-card">
                  <div className="why-card__icon">
                    <span className="why-card__icon-emoji">✦</span>
                  </div>
                  <h4 className="why-card__title">{w.title}</h4>
                  <p className="why-card__desc">{w.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CITIES */}
      <section className="section section--grey">
        <div className="container">
          <SectionHeader badge="Explore Cities" title="Properties Across UP" subtitle="We cover the most dynamic real estate markets in Uttar Pradesh." center/>
          <div className="cities-grid">
            {Object.entries(cityData).map(([slug, city], i) => (
              <FadeIn key={slug} delay={i*0.1}>
                <Link to={`/cities/${slug}`} className="city-card">
                  <div className="city-card__img-wrap">
                    <img src={city.heroImg} alt={city.name} loading="lazy" className="city-card__img"/>
                    <div className="city-card__overlay">
                      <h3 className="city-card__name">{city.name}</h3>
                      <p className="city-card__tag">{city.tagline}</p>
                      <span className="city-card__cta">Explore <ArrowRight size={16}/></span>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section">
        <div className="container">
          <SectionHeader badge="Our Services" title="End-to-End Property Solutions" subtitle="From finding your dream home to legal assistance — we handle everything." center/>
          <div className="grid-3">
            {services.slice(0,6).map((s,i) => (
              <FadeIn key={s.id} delay={i*0.08}>
                <div className="service-card white-card" style={{padding:'28px'}}>
                  <div className="service-card__icon">✦</div>
                  <h4 style={{fontFamily:'var(--font-heading)',marginBottom:'10px',color:'var(--navy)'}}>{s.title}</h4>
                  <p style={{fontSize:'0.88rem',color:'var(--text-secondary)',lineHeight:1.7}}>{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div style={{textAlign:'center',marginTop:'40px'}}>
            <Link to="/services" className="btn btn-primary">All Services <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      {/* LUXURY COLLECTION */}
      <section className="section section--offwhite">
        <div className="container">
          <SectionHeader badge="Luxury Collection" title="Premium & Exclusive Properties" subtitle="Our curated selection of the finest villas and luxury apartments." center/>
          <div className="grid-4">
            {luxury.map(p => <PropertyCard key={p.id} property={p}/>)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeader badge="Testimonials" title="What Our Clients Say" subtitle="Thousands of families trust Divyanshu Properties for their most important decisions." center light/>
          <div className="grid-4">
            {testimonials.slice(0,4).map(t => <TestimonialCard key={t.id} t={t}/>)}
          </div>
          <div style={{textAlign:'center',marginTop:'40px'}}>
            <Link to="/testimonials" className="btn btn-secondary">Read All Reviews <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      {/* RECENTLY ADDED */}
      <section className="section">
        <div className="container">
          <SectionHeader badge="Recently Added" title="Latest Listings" subtitle="Fresh properties added this week across all our cities." center/>
          <div className="grid-3">
            {recent.map(p => <PropertyCard key={p.id} property={p}/>)}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Ready to Find Your Dream Property?</h2>
            <p className="cta-banner__sub">Our experts are available 6 days a week to guide you through every step.</p>
          </div>
          <div className="cta-banner__btns">
            <Link to="/properties" className="btn btn-primary">Browse Properties</Link>
            <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
