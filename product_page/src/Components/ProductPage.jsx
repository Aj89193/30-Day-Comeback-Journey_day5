import React, { useState } from 'react'
import Product from './Product';

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 45.50,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    name: "Coffee Maker",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop"
  },
  {
    id: 6,
    name: "Running Shoes",
    price: 110.00,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
  }
];

const ProductPage = () => {
  const [searchValue,setSearchValue]=useState('');
  const [sortValue,setSortValue]=useState(null);
  const handleChange=(e)=>{
    setSearchValue(e.target.value);
  }

  const filteredProducts=products.filter(product=>product.name.toLowerCase().includes(searchValue.toLowerCase()))

  if (sortValue==='Low_To_High'){
    filteredProducts.sort((a,b)=> a.price - b.price)
  }

  if (sortValue==='High_To_Low'){
    filteredProducts.sort((a,b)=> b.price - a.price)
  }
  return (
    <>
      <div className='productSearch'>
            <input type='text' name='search product' value={searchValue} onChange={handleChange}/>
            <select value={sortValue} onChange={(e)=>setSortValue(e.target.value)}>
              <option value='Low_To_High'>Low to High</option>
              <option value='High_To_Low'>High to Low</option>
            </select>
        </div>
   <div className='productsPage'>
          
   {
    filteredProducts.map((product)=>(
        <Product key={product.id} name={product.name} price={product.price} image={product.image}/>
    ))
   }
   
   </div>
   </>
  )
}

export default ProductPage