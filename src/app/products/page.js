import React from 'react'
import ProductList from '../../componets/ProductList'

const page = async() => {
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json()
    // console.log(data)
    return (
      
      <div>
            <ProductList products={data.products} />
        </div>
  )
}

export default page