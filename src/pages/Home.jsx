import { useSelector, useDispatch } from 'react-redux'

import { getProducts } from '../api/getProducts'
import ProductCard from '../components/ProductCard'
import { useEffect } from 'react'


function Home() {
    const dispatch = useDispatch()
    const products = useSelector((state) => state.products.items)

    async function getAndStoreProducts() {
        const products = await getProducts();
        dispatch({ type: 'products/setProducts', payload: products })
    }

    useEffect(() => {
        !products.length && getAndStoreProducts()
    }, [])

    return (
        <section id="center">
            <h1>Products</h1>
            <div className="products-container">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    )
}

export default Home