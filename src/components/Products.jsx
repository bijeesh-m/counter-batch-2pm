import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

const Products = () => {


    const [products, setProducts] = useState([])


    const fetchProducts = () => {
        fetch("https://dummyjson.com/products")
            .then((res) => {
                return res.json()
            }).then((data) => {
                console.log(data);
                setProducts(data.products)
            })
    }


    useEffect(() => {
        fetchProducts()
    }, [])


  



    return (
        <div className=' p-10'>

            <div className=' grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
                {
                products?.map((product)=>{
                    return(
                        <ProductCard product={product} key={product.id}/>
                    )
                })
            }
            </div>

        </div>
    )
}

export default Products