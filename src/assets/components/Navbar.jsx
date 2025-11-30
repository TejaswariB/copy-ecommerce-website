import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User } from 'lucide-react';
import logo from '../Images/logo/logo.webp';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../../features/products/ProductSlice';


function Navbar() {

    const [isOpen, setIsOpen] = useState(false);
    const dispatch = useDispatch();
    const searchTerm = useSelector((state) => state.product.searchTerm);
    //cart

    const cartItems = useSelector((state) => state.cart.items);//this line gets the array of cart items stored in Redux.
    const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);






    //user toggle
    const handleUser = () => {
        setIsOpen(!isOpen);
    };
    return (
        <header className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
            <>
                <div className="py-4">

                    {/* logo, search bar and cart icon */}
                    <nav className="flex justify-between items-center container mx-auto md:py-6 px-6">
                        <div className="flex item-center">
                            <Link to="/" >
                                <img src={logo} alt="" className="h-10 w-40" />
                            </Link>
                        </div>

                        <ul className="container mx-20 flex flex-wrap justify-between md:flex-row px-4  md:px-2 items-center">
                            <div className="flex gap-4">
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
                            </div>

                            <div className={`${isOpen ? "flex flex-col absolute right-0 md:right-0 top-12 z-10 bg-zinc-50 p-4 gap-4" : "hidden"}`} >
                                <li>
                                    <Link to="/">Sign</Link>
                                </li>
                                <li>
                                    <Link to="/">My Account</Link>
                                </li>
                            </div>

                            <form className="w-1/2 sm:block hidden">
                                <input type="text"
                                    placeholder='search product'
                                    className="bg-zinc-100 rounded-md border border-zinc-200 focus:outline-none px-3 py-3 w-full"
                                    value={searchTerm}
                                    onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                                />
                            </form>

                            {/* adding icons */}
                            <User size={40} className="bg-gray-200 p-2 text-black rounded cursor-pointer"
                                onClick={handleUser} />
                        </ul>


                        <div className="relative">
                            <Link to={"/cartpage"}>
                                {/* to="/cartpage" */}
                                <ShoppingCart size={54} className="cursor-pointer bg-gray-100 px-3 py-2 rounded-full" />

                                {itemCount > 0 && (<span className="absolute -top-2 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 items-center justify-center flex">{itemCount}</span>)}
                            </Link>
                        </div>

                    </nav>

                </div>

            </>
        </header>
    );
}
export default Navbar;

