import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { SectionHeader } from '../components/SectionHeader'
import PropertyCard from '../components/PropertyCard'
import { properties, cities, types, availabilities } from '../data/properties'
import '../components/components.css'
import './Properties.css'

export default function Properties() {
  const [city, setCity] = useState('All')
  const [type, setType] = useState('All')
  const [avail, setAvail] = useState('All')
  const [budget, setBudget] = useState('All')

  const filtered = useMemo(() => properties.filter(p => {
    if (city !== 'All' && p.city !== city) return false
    if (type !== 'All' && p.type !== type) return false
    if (avail !== 'All' && p.availability !== avail) return false
    return true
  }), [city, type, avail])

  const FilterPill = ({ value, active, onClick }) => (
    <button className={`filter-pill ${active ? 'active' : ''}`} onClick={onClick}>{value}</button>
  )

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero__bg" style={{backgroundImage:'url(https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=1400&q=80)'}}></div>
        <div className="page-hero__overlay"></div>
        <div className="container page-hero__content">
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <h1 style={{color:'var(--white)',marginBottom:'12px'}}>All <span style={{color:'var(--gold)'}}>Properties</span></h1>
            <p style={{color:'rgba(255,255,255,0.75)',fontSize:'1.05rem'}}>Browse {properties.length}+ verified premium listings across Uttar Pradesh.</p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="filters-bar">
        <div className="container">
          <div className="filters-section">
            <span className="filters-label">City:</span>
            <div className="filters-pills">
              {cities.map(c => <FilterPill key={c} value={c} active={city===c} onClick={() => setCity(c)}/>)}
            </div>
          </div>
          <div className="filters-section">
            <span className="filters-label">Type:</span>
            <div className="filters-pills">
              {types.map(t => <FilterPill key={t} value={t} active={type===t} onClick={() => setType(t)}/>)}
            </div>
          </div>
          <div className="filters-section">
            <span className="filters-label">Availability:</span>
            <div className="filters-pills">
              {availabilities.map(a => <FilterPill key={a} value={a} active={avail===a} onClick={() => setAvail(a)}/>)}
            </div>
          </div>
          <div className="filters-count">{filtered.length} properties found</div>
        </div>
      </section>

      {/* Grid */}
      <section className="section">
        <div className="container">
          {filtered.length > 0 ? (
            <motion.div className="grid-3" layout>
              {filtered.map(p => (
                <motion.div key={p.id} layout initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{duration:0.3}}>
                  <PropertyCard property={p}/>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="no-results">
              <div style={{fontSize:'3rem',marginBottom:'16px'}}>🏠</div>
              <h3 style={{color:'var(--navy)',marginBottom:'8px'}}>No Properties Found</h3>
              <p>Try adjusting your filters to see more results.</p>
              <button className="btn btn-primary" style={{marginTop:'20px'}} onClick={() => { setCity('All'); setType('All'); setAvail('All') }}>Clear Filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
