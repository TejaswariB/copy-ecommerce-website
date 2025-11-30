import React from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import Home from './Pages/Home';
import CartPage from './Pages/CartPage';
import ProductDetails from './Pages/ProductDetails';
import Navbar from './assets/components/Navbar';
import { Provider } from 'react-redux';
import { store } from './App/Store';

function App() {
  return (
  <Provider store={store}>
    <BrowserRouter > 
  <Navbar/>
   <main className="pt-28 "></main>
  <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/product/:id" element={<ProductDetails/>}/>
   <Route path="/cartpage" element={<CartPage/>}/>
    </Routes>
    </BrowserRouter> 
  </Provider>
  );
}

export default App;

{/* <BrowserRouter> -----> it enables the routing in the app, keep tracking of the current url , and updates the ui when ever the url changes */}