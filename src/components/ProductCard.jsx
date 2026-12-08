import React from 'react'

import hero from "../assets/hero.png"

const ProductCard = ({product}) => {

  
  console.log(product);
  
  return (
    <div className=' border flex flex-col justify-center items-center p-5 gap-2'>
        <img src={product.thumbnail} alt="product-image" />
        <h1 className=' font-bold text-2xl'>{product.title}</h1>
        <p className=' font-semibold italic'>{product.category}</p>
        <h1 className=' text-3xl font-bold'>$ {product.price}</h1>
    </div>
  )
}

export default ProductCard