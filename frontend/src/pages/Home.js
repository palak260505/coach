import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";
import "./Home.css";

function Home({ addToCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
  setProducts([
    {
    id: 1,
    name: "Coach Tabby Shoulder Bag",
    price: 12000,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e"
  },
  {
    id: 2,
    name: "Coach Pillow Tabby 26",
    price: 14500,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  },
  {
    id: 3,
    name: "Coach Willow Tote",
    price: 13500,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  },
  {
    id: 4,
    name: "Coach Rogue 25",
    price: 18000,
    image: "https://images.unsplash.com/photo-1593032465171-8f0b1d9c1b7c"
  },
  {
    id: 5,
    name: "Coach Swinger Bag",
    price: 9500,
    image: "https://images.unsplash.com/photo-1614179689702-355944cd0918"
  },
  {
    id: 6,
    name: "Coach Cassie Crossbody",
    price: 11000,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
  },
  {
    id: 7,
    name: "Coach Dempsey Tote",
    price: 10500,
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c"
  },
  {
    id: 8,
    name: "Coach Studio Shoulder Bag",
    price: 15000,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 9,
    name: "Coach Charter Backpack",
    price: 17000,
    image: "https://images.unsplash.com/photo-1581605405669-fcdf81165afa"
  },
  {
    id: 10,
    name: "Coach Field Tote 30",
    price: 14000,
    image: "https://images.unsplash.com/photo-1575844264781-7e8c1e8dc5c5"
  },
  {
    id: 11,
    name: "Coach Georgie Saddle Bag",
    price: 9800,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  },
  {
    id: 12,
    name: "Coach Beat Shoulder Bag",
    price: 15500,
    image: "https://images.unsplash.com/photo-1601924582975-7e8c7f5bcd1f"
  },
  {
    id: 13,
    name: "Coach Parker Top Handle",
    price: 16000,
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
  },
  {
    id: 14,
    name: "Coach Shay Shoulder Bag",
    price: 12500,
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e"
  },
  {
    id: 15,
    name: "Jet Shoulder",
    price: 30000,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
  }
  ]);
}, []);

  return (
    <>
    <Hero/>
    <div className="container">
      <h1>Luxury Handbags</h1>

      <div className="grid">
        {products.map(p => (
          <ProductCard 
            key={p.id} 
            product={p} 
            addToCart={addToCart}  // 👈 IMPORTANT
          />
        ))}
      </div>
    </div>
  </>
  );
}

export default Home;