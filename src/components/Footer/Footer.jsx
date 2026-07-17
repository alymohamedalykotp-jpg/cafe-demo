import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter
} from "react-icons/fa";

import "./Footer.css";


function Footer(){

return(

<footer className="footer">


<div className="footer-container">


<div className="footer-brand">

<h2>
☕ Scoops & Brews
</h2>

<p>

Coffee, ice cream, and unforgettable moments.

</p>

</div>



<div className="footer-links">

<h3>
Quick Links
</h3>

<Link to="/">Home</Link>

<Link to="/menu">Menu</Link>

<Link to="/about">About</Link>

<Link to="/gallery">Gallery</Link>

<Link to="/contact">Contact</Link>

</div>



<div className="footer-contact">

<h3>
Contact
</h3>

<p>
📍 Your Address
</p>

<p>
☎ Your Phone
</p>

<p>
✉ Your Email
</p>

</div>



<div className="footer-social">

<h3>
Follow Us
</h3>


<div>

<FaInstagram/>

<FaFacebook/>

<FaTwitter/>

</div>


</div>


</div>



<div className="footer-bottom">

<p>
© 2026 Scoops & Brews. All Rights Reserved.
</p>

</div>


</footer>

);

}


export default Footer;