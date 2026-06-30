import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

export default function TestimonialCard({ t }) {
  return (
    <motion.div className="tcard glass-card" style={{padding:'28px',background:'rgba(255,255,255,0.07)',backdropFilter:'blur(20px)',WebkitBackdropFilter:'blur(20px)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:'var(--radius-lg)'}}
      whileHover={{ y:-4 }} transition={{ duration:0.3 }}>
      <div style={{display:'flex',gap:'4px',marginBottom:'16px'}}>
        {Array.from({length:5}).map((_,i) => (
          <Star key={i} size={16} fill={i < t.rating ? 'var(--gold)' : 'none'} color={i < t.rating ? 'var(--gold)' : 'rgba(255,255,255,0.2)'} />
        ))}
      </div>
      <p style={{fontSize:'0.9rem',color:'rgba(255,255,255,0.8)',lineHeight:1.7,fontStyle:'italic',marginBottom:'20px'}}>"{t.review}"</p>
      <div style={{display:'flex',alignItems:'center',gap:'14px',paddingTop:'16px',borderTop:'1px solid rgba(255,255,255,0.1)'}}>
        <img src={t.avatar} alt={t.name} style={{width:'48px',height:'48px',borderRadius:'50%',objectFit:'cover',border:'2px solid var(--gold)'}} loading="lazy"/>
        <div>
          <div style={{fontWeight:700,color:'var(--white)',fontSize:'0.95rem'}}>{t.name}</div>
          <div style={{fontSize:'0.78rem',color:'var(--gold)'}}>{t.city} · {t.property}</div>
        </div>
      </div>
    </motion.div>
  )
}
