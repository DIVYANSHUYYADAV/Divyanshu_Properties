import { motion } from 'framer-motion'

export function SectionHeader({ badge, title, subtitle, center, light }) {
  return (
    <motion.div
      className={`section-header ${center ? 'section-header--center' : ''}`}
      initial={{ opacity:0, y:30 }}
      whileInView={{ opacity:1, y:0 }}
      viewport={{ once:true }}
      transition={{ duration:0.6 }}
    >
      {badge && <span className={`badge badge-gold section-header__badge`}>{badge}</span>}
      <h2 className={`section-header__title ${light ? 'light' : ''}`}>{title}</h2>
      {subtitle && <p className={`section-header__sub ${light ? 'light' : ''}`}>{subtitle}</p>}
      <div className={`gold-line ${center ? 'gold-line--center' : ''}`}></div>
    </motion.div>
  )
}

export function FadeIn({ children, delay=0, direction='up' }) {
  const variants = {
    hidden: { opacity:0, y: direction==='up' ? 30 : direction==='down' ? -30 : 0, x: direction==='left' ? 30 : direction==='right' ? -30 : 0 },
    visible: { opacity:1, y:0, x:0 }
  }
  return (
    <motion.div variants={variants} initial="hidden" whileInView="visible" viewport={{ once:true }} transition={{ duration:0.6, delay }}>
      {children}
    </motion.div>
  )
}
