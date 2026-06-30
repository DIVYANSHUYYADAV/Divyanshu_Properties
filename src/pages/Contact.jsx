import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import { SectionHeader, FadeIn } from '../components/SectionHeader'
import '../components/components.css'
import './Contact.css'

const IgIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
const FbIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
const TwIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
const YtIcon = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', city:'', message:'' })
  const [sent, setSent] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    const subject = encodeURIComponent(`Property Enquiry from ${form.name} – ${form.city || 'UP'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCity: ${form.city}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:yadav145813@gmail.com?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
    setForm({ name:'', email:'', phone:'', city:'', message:'' })
  }

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section style={{background:'linear-gradient(135deg,var(--navy),var(--navy-light))',padding:'120px 0 60px',minHeight:'320px',display:'flex',alignItems:'center'}}>
        <div className="container">
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}}>
            <h1 style={{color:'var(--white)',marginBottom:'12px'}}>Get in <span style={{color:'var(--gold)'}}>Touch</span></h1>
            <p style={{color:'rgba(255,255,255,0.75)',fontSize:'1.05rem',maxWidth:'480px'}}>We're here to help you find the perfect property. Reach out and our experts will respond within 24 hours.</p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          {/* Form */}
          <FadeIn direction="left">
            <div className="white-card contact-form-card">
              <h3 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'6px'}}>Send Us a Message</h3>
              <p style={{fontSize:'0.88rem',color:'var(--text-secondary)',marginBottom:'28px'}}>Fill in your details — your message will be sent directly to <strong>yadav145813@gmail.com</strong>.</p>
              {sent && <div className="contact-success">✅ Your email client has opened! Your message will be sent to yadav145813@gmail.com</div>}
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label>Full Name *</label>
                    <input type="text" required placeholder="Rajesh Kumar" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
                  </div>
                  <div className="contact-form__group">
                    <label>Email Address *</label>
                    <input type="email" required placeholder="rajesh@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
                  </div>
                </div>
                <div className="contact-form__row">
                  <div className="contact-form__group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/>
                  </div>
                  <div className="contact-form__group">
                    <label>Interested City</label>
                    <select value={form.city} onChange={e=>setForm({...form,city:e.target.value})}>
                      <option value="">Select City</option>
                      {['Mirzapur','Varanasi','Prayagraj','Kanpur','Lucknow'].map(c=><option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="contact-form__group">
                  <label>Your Message *</label>
                  <textarea rows={5} required placeholder="Tell us what you're looking for..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})}></textarea>
                </div>
                <button type="submit" className="btn btn-primary" style={{width:'100%',justifyContent:'center'}}>
                  <Send size={18}/> Send Message
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Info */}
          <FadeIn direction="right" delay={0.2}>
            <div style={{display:'flex',flexDirection:'column',gap:'20px'}}>
              {/* Info Card */}
              <div className="white-card contact-info-card">
                <h4 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'20px'}}>Contact Information</h4>
                {[
                  {icon:<MapPin size={20}/>, label:'Office Address', val:'123 Civil Lines, Mirzapur, Uttar Pradesh – 231001'},
                  {icon:<Phone size={20}/>, label:'Phone Number', val:'+91 88817 84090'},
                  {icon:<Mail size={20}/>, label:'Email Address', val:'yadav145813@gmail.com'},
                  {icon:<Clock size={20}/>, label:'Business Hours', val:'Mon–Sat 9AM–7PM · Sun 10AM–4PM'},
                ].map(item => (
                  <div key={item.label} className="contact-info-item">
                    <div className="contact-info-icon">{item.icon}</div>
                    <div>
                      <div style={{fontSize:'0.75rem',fontWeight:700,color:'var(--gold)',textTransform:'uppercase',letterSpacing:'1px',marginBottom:'2px'}}>{item.label}</div>
                      <div style={{fontSize:'0.9rem',color:'var(--text-secondary)'}}>{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp Quick Reach */}
              <a href="https://wa.me/918881784090?text=Hi%20Divyanshu%2C%20I%20want%20to%20enquire%20about%20a%20property." target="_blank" rel="noopener noreferrer" className="whatsapp-cta">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                <div>
                  <div style={{fontWeight:700,fontSize:'0.95rem'}}>Chat on WhatsApp</div>
                  <div style={{fontSize:'0.8rem',opacity:0.85}}>+91 88817 84090 · Quick Reply</div>
                </div>
              </a>

              {/* Socials */}
              <div className="white-card contact-info-card">
                <h4 style={{fontFamily:'var(--font-heading)',color:'var(--navy)',marginBottom:'16px'}}>Follow Us</h4>
                <div style={{display:'flex',gap:'12px'}}>
                  {[{icon:<IgIcon/>, label:'Instagram'},{icon:<FbIcon/>, label:'Facebook'},{icon:<TwIcon/>, label:'Twitter'},{icon:<YtIcon/>, label:'YouTube'}].map(s => (
                    <a key={s.label} href="#" aria-label={s.label} className="contact-social">{s.icon}</a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="contact-map">
                <div className="contact-map__inner">
                  <MapPin size={36} color="var(--gold)"/>
                  <p style={{color:'var(--text-secondary)',fontSize:'0.9rem',textAlign:'center',marginTop:'12px'}}>Mirzapur, Uttar Pradesh<br/><span style={{fontSize:'0.8rem',color:'var(--text-light)'}}>Google Maps Embed Placeholder</span></p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
