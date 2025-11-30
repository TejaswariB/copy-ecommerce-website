import React from 'react';
import logo from '../Images/logo/logo.webp';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import {Link} from 'react-router-dom';

function Footer() {  

     return(  <footer className="bg-slate-900 shadow-md">

     <div className="container mx-auto px-4" >
        <div className="min-h-16">
            <div className="flex justify-between items-center flex-col md:flex-row py-4">
                <h2 className="text-4xl text-white font-bolt">Subscribe our NewsLetter</h2>
                <form className="md:w-1/3 w-full mt-8 md:mt-0 relative">
                    <input type="text" placeholder="Enter your email" className="py-4 px-4 rounded shadow-md w-full"/>
                    <button className="bg-gray-200 py-3 px-4 rounded-full absolute right-3 top-1">Submit</button>
                </form>
            </div>
        </div>
     </div>

<div className=" bg-slate-800 text-white py-8">
<div className="container mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div>
            <img src={logo} className="h-10 w-40 my-4"/>
            <p>What is Lorem Ipsum? Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been</p>
        
        <div className="flex items-center gap-8 mt-5">
           <Facebook
           size={40}
            className="bg-white text-black rounded-md p-2"
            /> 
            <Twitter
           size={40}
            className="bg-white text-black rounded-md p-2"
            /> 

            <Youtube
           size={40}
            className="bg-white text-black rounded-md p-2"
            /> 

            <Instagram
           size={40}
            className="bg-white text-black rounded-md p-2"
            /> 
           
        </div>
        </div>
        <div>
            <h2 className="text-2xl font-semibold my-4">pages</h2>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/">About</Link>
                </li>
                <li>
                    <Link to="/">FAQs</Link>
                </li>
                <li>
                    <Link to="/">Contact</Link>
                </li>
            </ul>
        </div>
        <div>
            <h2 className="text-2xl font-semibold my-4">Categories</h2>
            <ul>
                <li>
                    <Link to="/">Monitors</Link>
                </li>
                <li>
                    <Link to="/">GPUs</Link>
                </li>
                <li>
                    <Link to="/">Laptops</Link>
                </li>
                <li>
                    <Link to="/">Power Supply</Link>
                </li>
            </ul>
        </div>
        <div>
             <h2 className="text-2xl font-semibold my-4">Categories</h2>
             <p>The terrain and climate of Washington divide the state into a rainy western </p>
             <p>+91 9898989898</p>
             <p>+91 6738297363</p>
        </div>
    </div>
</div>
</div>
<div className="container mx-auto text-center py-4 text-white">
    <p>Copyright & copy:2025 Learning</p>
</div>
     </footer>
      );
}

export default Footer;