import React from 'react';
import Footer from '../assets/components/Footer';
import ProductGrid from '../assets/components/ProductGrid';
import { useDispatch } from 'react-redux';
import { setSelectedCategory } from '../features/products/ProductSlice';

const Categories = [
  // "ALL",
  // "Graphic Cards",
  // "Laptops",
  // "Monitors",
  // "Power Supply"
  "All",
  "graphic-card",
  "laptop",
  "monitor",
  "power-supply"
];
function Home() {

  const dispatch = useDispatch();

  return (<div>
    <div className="bg mt-5"></div>
    <div className="container mx-auto my-10 px-4">
      <div className="flex flex-wrap gap-4">
        {Categories.map((cat) => {
          return (<button className="bg-gray-300 py-2 px-4 rounded-md text-black active:scale-105 hover:bg-zinc-400 transition-all ease-in  
                 " key={cat} onClick={() => dispatch(setSelectedCategory(cat))}>{cat}</button>
          );
        }
        )}
      </div>
      <ProductGrid />
    </div>
    <Footer />
  </div>
  );
}
export default Home;