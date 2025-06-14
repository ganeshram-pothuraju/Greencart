import { createContext, useContext, useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {dummyProducts} from "../assets/assets"
import toast from "react-hot-toast"
import axios from "axios"

axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND-URL;

// createContext is used to create custom context hook
export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [isSeller, setIsSeller] = useState(false)
  const [showUserLogin, setShowUserLogin] = useState(false)
  const [products, setProducts] = useState([])
  const [cartItems, setCartItems] = useState({})
  const [searchQuery, setSearchQuery] = useState({})
 

  const fetchProducts = async ()=>{
    setProducts(dummyProducts)
  }

    //Add to cartItems
  const addToCart = (itemId )=>{
    let cartData = structuredClone(cartItems);

    if(cartData[itemId]){
      cartData[itemId] += 1;
    } else{
      cartData[itemId] = 1;
    }
    setCartItems(cartData)
    toast.success("Added to Cart")
  }

  //update cart item quantity
  const updateCartItem = (itemId, quantity)=>{
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData)
    toast.success("Cart Updated")
  }

  //Remove Product from Cart
  const removeFromCart = (itemId)=>{
    let cartData = structuredClone(cartItems);
    if(cartData[itemId]){
      cartData[itemId] -= 1;
      if(cartData[itemId] === 0){
        delete cartData[itemId];
      }
    }
    toast.success("Removed from cart")
    setCartItems(cartData)
  }

  //get cart count
  const getCartCount = ()=>{
    let totalCount = 0;
    for(const item in cartItems){
      totalCount += cartItems[item];
    }
    return totalCount;
  }

  //get cart total amount
  const getCartAmount = () => {
  let totalAmount = 0;
  for (const itemId in cartItems) {
    const product = products.find((p) => p._id === itemId);
    if (product) {
      totalAmount += product.offerPrice * cartItems[itemId];
    }
  }
  return Math.floor(totalAmount * 100) / 100;
};


  useEffect(()=>{
    fetchProducts()
  },[])
  const value = { navigate, user, setUser, setIsSeller, isSeller,
    showUserLogin, setShowUserLogin, products, currency, addToCart, updateCartItem, removeFromCart, cartItems, searchQuery, setSearchQuery, getCartAmount,getCartCount, axios
  }
  // This is a React hook that runs after the component mounts (loads the first time).
  // The [] at the end means this will run only once (like componentDidMount() in class components).
  // Inside the useEffect, it calls fetchProducts() to load the products and update the UI.

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  return useContext(AppContext)
}
