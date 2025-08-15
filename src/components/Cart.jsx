import React from 'react'
import { AiOutlineClose } from "react-icons/ai";
import { FaTrash } from "react-icons/fa";
import { useDispatch,useSelector } from "react-redux";
import { DeleteItem } from '../redux/createSlice';
import { IncrementItem } from '../redux/createSlice';
import { DecrementItem } from '../redux/createSlice';

function Cart({ showCart, setShowCart }) {
  
  const dispatch = useDispatch();
  let items = useSelector(state=>state.cart);
  console.log(items);
  
  // This can be used for setting the range 
  // function getRandomInteger(min, max){
  //   return Math.floor(Math.random() * (max - min + 1)) + min;
  // }

  function calculateTax(totalPrice,tax){
     return totalPrice * tax;
  }
   

  const totalPrice = items.reduce((total,item)=>total + (item.food_price * item.quantity),0);
  // const delivery =  getRandomInteger(20,50);
  const delivery = 40;
  const taxes =  calculateTax(totalPrice,0.02).toFixed(2);
  const total = (totalPrice + delivery + Math.round(taxes));

  return (
    <div className={`fixed top-0 right-0 h-full bg-white shadow-lg z-50 transition-transform duration-300
      w-full sm:w-[40vw] md:w-[50vw] ${showCart ?"translate-x-full" : "translate-x-0"  }`}>
    
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b">
        <span className="text-2xl md:text-3xl text-red-500 font-serif">Order Items</span>
        <span className="text-2xl md:text-3xl cursor-pointer" onClick={() => setShowCart(true)}>
          <AiOutlineClose />
        </span>
      </div>
    
      {/* Scrollable Order Items (Hidden Scrollbar) */}
      <div className="overflow-y-auto max-h-[calc(100vh-480px)] px-4 md:px-6 py-4 scrollbar-none">
        {items.map((item,index)=>(
            <div key={index} className="flex gap-4 md:gap-6 p-4 shadow-md rounded-md bg-gray-50 mb-4">
           
            <img className="w-[120px] h-[80px] md:w-[240px] md:h-[120px] object-cover rounded-md" src={item.food_image} alt="Item" />
      
            <div className="flex flex-col justify-between">
              <span className="text-lg md:text-xl font-serif">{item.food_name}</span>
              <div className="flex items-center gap-2">
                <button onClick={()=>dispatch(DecrementItem(item.id))} className="px-3 py-1 md:px-4 md:py-2 bg-gray-200 rounded-lg hover:bg-gray-300">-</button>
                <span className="px-3 py-1 md:px-4 md:py-2 bg-gray-200 text-lg font-semibold">{item.quantity}</span>
                <button onClick={()=>dispatch(IncrementItem(item.id))} className="px-3 py-1 md:px-4 md:py-2 bg-gray-200 rounded-lg hover:bg-gray-300">+</button>
              </div>
            </div>
      
            
            <div className="flex flex-col items-center justify-between">
              <span className="text-lg text-red-500 font-semibold">Rs {item.food_price}/-</span>
              <button onClick={()=>dispatch(DeleteItem(item.id))} className="text-red-600 hover:text-red-800 p-2">
                <FaTrash size={20} md:size={24} />
              </button>
            </div>
          </div>
        ))}
        
        </div>
    
        
    
      {/* Footer (Fixed at Bottom) */}
      <div className="sticky bottom-0 bg-white p-4 shadow-lg">
        <hr className="border-t-2 border-black my-4" />
    
        {/* Subtotal, Taxes, Fees */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between">
            <span className="text-lg md:text-xl font-medium">Sub Total</span>
            <span className="text-lg md:text-xl text-red-500 font-semibold">Rs {totalPrice}/-</span>
          </div>
    
          <div className="flex justify-between">
            <span className="text-lg md:text-xl font-medium">Delivery Fee</span>
            <span className="text-lg md:text-xl text-red-500 font-semibold">Rs {delivery}-</span>
          </div>
    
          <div className="flex justify-between">
            <span className="text-lg md:text-xl font-medium">Taxes</span>
            <span className="text-lg md:text-xl text-red-500 font-semibold">Rs {taxes}/-</span>
          </div>
        </div>
    
        <hr className="border-t-2 border-black my-4" />
    
        {/* Total Amount */}
        <div className="flex justify-between items-center">
          <span className="text-2xl md:text-3xl text-green-500 font-bold">Total</span>
          <span className="text-2xl md:text-3xl text-red-500 font-semibold">Rs {total}/-</span>
        </div>
    
        {/* Place Order Button */}
        <button className="w-full mt-4 py-3 bg-green-600 text-xl text-white font-bold rounded-md hover:bg-green-700">
          Place Order
        </button>
      </div>
    </div>
    



  )
}

export default Cart;