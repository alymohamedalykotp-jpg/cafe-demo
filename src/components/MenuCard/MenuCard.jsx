import { motion } from "framer-motion";
import { FaHeart, FaStar } from "react-icons/fa";
import "./MenuCard.css";

function MenuCard({ item }) {
  return (
    <motion.div
      className="menu-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
    >
      <div className="menu-image">

        {item.featured && (
          <div className="featured-badge">
            <FaStar />
            Featured
          </div>
        )}

        <button className="favorite-btn">
          <FaHeart />
        </button>

        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x600/2b2b2b/d4a373?text=Scoops+%26+Brews";
          }}
        />
      </div>

      <div className="menu-content">

        <span className="category">
          {item.category}
        </span>

        <h3>{item.name}</h3>

        <div className="price-row">
          <span className="price">
            {item.price}
          </span>

          <button className="order-btn">
            View
          </button>
        </div>

      </div>
    </motion.div>
  );
}

export default MenuCard;