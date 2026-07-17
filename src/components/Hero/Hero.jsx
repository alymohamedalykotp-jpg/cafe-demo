import { motion } from "framer-motion";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="overlay"></div>

      <div className="particles">

        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>

      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity:0, y:80 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:1 }}
      >

        <motion.h1

        initial={{ opacity:0 }}

        animate={{ opacity:1 }}

        transition={{ delay:.4 }}

        >

        Coffee. Ice Cream. Happiness.

        </motion.h1>

        <motion.p

        initial={{ opacity:0 }}

        animate={{ opacity:1 }}

        transition={{ delay:.8 }}

        >

        Fresh coffee, handcrafted treats, and premium ice cream served every day.

        </motion.p>

        <motion.button

        whileHover={{ scale:1.08 }}

        whileTap={{ scale:.95 }}

        >

        Explore Menu

        </motion.button>

      </motion.div>

    </section>
  );
}

export default Hero;