import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function FAQAccordion({ faqs }) {
  const [open, setOpen] = useState(null)
  return (
    <div className="faq-list">
      {faqs.map((faq, i) => (
        <div key={i} className={`faq-item ${open===i ? 'open' : ''}`}>
          <button className="faq-question" onClick={() => setOpen(open===i ? null : i)}>
            <span>{faq.q}</span>
            <motion.span animate={{ rotate: open===i ? 180 : 0 }} transition={{ duration:0.3 }}>
              <ChevronDown size={20}/>
            </motion.span>
          </button>
          <AnimatePresence>
            {open===i && (
              <motion.div className="faq-answer"
                initial={{ height:0, opacity:0 }}
                animate={{ height:'auto', opacity:1 }}
                exit={{ height:0, opacity:0 }}
                transition={{ duration:0.35 }}>
                <p>{faq.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
