import { motion } from "framer-motion";
import { 
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";

import "./Contact.css";


function Contact(){

return(

<section className="contact-page">


<motion.h1

initial={{opacity:0,y:-50}}

whileInView={{opacity:1,y:0}}

transition={{duration:.8}}

>

Contact Us

</motion.h1>



<div className="contact-container">


<motion.div

className="contact-info"

initial={{opacity:0,x:-80}}

whileInView={{opacity:1,x:0}}

transition={{duration:.8}}

>


<div className="contact-card">

<FaMapMarkerAlt/>

<div>

<h3>Address</h3>

<p>
Your Café Address Here
</p>

</div>

</div>



<div className="contact-card">

<FaPhone/>

<div>

<h3>Phone</h3>

<p>
+1 (000) 000-0000
</p>

</div>

</div>



<div className="contact-card">

<FaEnvelope/>

<div>

<h3>Email</h3>

<p>
hello@scoopsandbrews.com
</p>

</div>

</div>



<div className="contact-card">

<FaClock/>

<div>

<h3>Opening Hours</h3>

<p>
Mon - Sun: 8:00 AM - 10:00 PM
</p>

</div>

</div>


</motion.div>





<motion.form

className="contact-form"

initial={{opacity:0,x:80}}

whileInView={{opacity:1,x:0}}

transition={{duration:.8}}

>


<input

type="text"

placeholder="Your Name"

/>



<input

type="email"

placeholder="Your Email"

/>



<textarea

placeholder="Your Message"

rows="6"

/>



<button>

Send Message

</button>


</motion.form>


</div>





<div className="map-box">

Google Maps Location

</div>



</section>

);

}


export default Contact;