import { motion } from "framer-motion";
import "./About.css";

function About(){

return(

<section className="about-page">


<motion.div
className="about-image"

initial={{opacity:0,x:-80}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
>

<img
src="https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=900&q=80"
alt="Cafe"
/>

</motion.div>



<motion.div
className="about-content"

initial={{opacity:0,x:80}}
whileInView={{opacity:1,x:0}}
transition={{duration:1}}
>


<h1>
Our Story
</h1>


<p>

At Scoops & Brews, every cup of coffee and every scoop of ice cream is made with passion.

We believe a café should be more than a place to grab a drink. It should be a place where people create memories, relax, and enjoy quality flavors.

</p>


<div className="stats">


<div>
<h2>10+</h2>
<span>Years Experience</span>
</div>


<div>
<h2>50+</h2>
<span>Menu Items</span>
</div>


<div>
<h2>10K+</h2>
<span>Happy Guests</span>
</div>


</div>


</motion.div>


</section>

);

}

export default About;