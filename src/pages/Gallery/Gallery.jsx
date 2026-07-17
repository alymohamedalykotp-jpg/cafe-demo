import { motion } from "framer-motion";
import "./Gallery.css";


const images = [

"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",

"https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",

"https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",

"https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80",

"https://images.unsplash.com/photo-1561047029-3000c68339ca?auto=format&fit=crop&w=900&q=80",

"https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80"

];


function Gallery(){

return(

<section className="gallery-page">


<motion.h1

initial={{opacity:0,y:-50}}

whileInView={{opacity:1,y:0}}

transition={{duration:.8}}

>

Our Gallery

</motion.h1>



<div className="gallery-grid">


{

images.map((image,index)=>(


<motion.div

className="gallery-card"

key={index}

initial={{opacity:0,scale:.8}}

whileInView={{opacity:1,scale:1}}

transition={{
duration:.5,
delay:index*.1
}}

>


<img

src={image}

alt="Cafe gallery"

/>


<div className="gallery-overlay">

Scoops & Brews

</div>


</motion.div>


))

}


</div>


</section>

);

}


export default Gallery;