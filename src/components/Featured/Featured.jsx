import { useState } from "react";
import menuData from "../../data/menuData";
import MenuCard from "../MenuCard/MenuCard";
import "./Featured.css";
function Featured(){

  const [category,setCategory]=useState("All");
  const [search,setSearch]=useState("");

  const filtered = menuData.filter((item)=>{

    const categoryMatch =
      category === "All" || item.category === category;

    const searchMatch =
      item.name.toLowerCase().includes(search.toLowerCase());

    return categoryMatch && searchMatch;

  });


  return(
    <section className="featured">

      <h2>Featured Menu</h2>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search your favorite drink..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

      </div>


      <div className="buttons">

        <button onClick={()=>setCategory("All")}>
          All
        </button>

        <button onClick={()=>setCategory("Coffee")}>
          ☕ Coffee
        </button>

        <button onClick={()=>setCategory("Ice Cream")}>
          🍦 Ice Cream
        </button>

        <button onClick={()=>setCategory("Breakfast")}>
          🍳 Breakfast
        </button>

        <button onClick={()=>setCategory("Sandwiches")}>
          🥪 Sandwiches
        </button>

        <button onClick={()=>setCategory("Treats")}>
          🍰 Treats
        </button>

      </div>


      <div className="grid">

        {
          filtered.map(item=>(
            <MenuCard
              key={item.id}
              item={item}
            />
          ))
        }

      </div>

    </section>
  );

}


export default Featured;