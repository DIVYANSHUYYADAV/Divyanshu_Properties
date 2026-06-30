import { motion } from 'framer-motion'
import { Bed, Bath, Car, Maximize2, MapPin, Tag, Eye, Heart } from 'lucide-react'
import { useState } from 'react'
import './PropertyCard.css'

export default function PropertyCard({ property }) {
  const { title, city, locality, price, type, area, beds, baths, parking, furnished, status, availability, img, desc } = property
  const [liked, setLiked] = useState(false)
  const availColor = { Buy:'badge-navy', Rent:'badge-green', Lease:'badge-blue' }

  return (
    <motion.div className="prop-card" whileHover={{ y:-6 }} transition={{ duration:0.3 }}>
      <div className="prop-card__img-wrap">
        <img src={img} alt={title} loading="lazy" className="prop-card__img" />
        <div className="prop-card__overlay-badges">
          <span className={`badge ${availColor[availability]}`}>{availability}</span>
          <span className="badge badge-gold">{type}</span>
        </div>
        <button className={`prop-card__heart ${liked ? 'liked' : ''}`} onClick={() => setLiked(!liked)} aria-label="Wishlist">
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <div className="prop-card__status">{status}</div>
      </div>

      <div className="prop-card__body">
        <div className="prop-card__location"><MapPin size={14}/>{locality}, {city}</div>
        <h3 className="prop-card__title">{title}</h3>
        <p className="prop-card__desc">{desc}</p>
        <div className="prop-card__price">{price}</div>

        <div className="prop-card__specs">
          <span title="Bedrooms"><Bed size={15}/>{beds} Bed</span>
          <span title="Bathrooms"><Bath size={15}/>{baths} Bath</span>
          <span title="Parking"><Car size={15}/>{parking > 0 ? `${parking}P` : 'No P'}</span>
          <span title="Area"><Maximize2 size={15}/>{area} sqft</span>
        </div>

        <div className="prop-card__footer">
          <span className="prop-card__furnished"><Tag size={13}/>{furnished}</span>
          <button className="btn btn-primary btn-sm prop-card__btn">
            <Eye size={15}/> View Details
          </button>
        </div>
      </div>
    </motion.div>
  )
}
