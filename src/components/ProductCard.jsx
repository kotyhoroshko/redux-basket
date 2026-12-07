import { useDispatch } from 'react-redux'

function ProductCard({ product }) {
  
  const dispatch = useDispatch()

  function buy(product) {
    dispatch({ type: 'basket/addToBasket', payload: product });
  }

  return (
    <div className="product-card">
      <img src={product.url} alt={product.title} width="600" height="600" />
      <p className="product-card__title">{product.title}</p>
      <p className="product-card__price">${product.price.toFixed(2)}</p>
      <button className="product-card__add-to-cart" onClick={ () => buy(product) }>Add to Cart
      </button>
    </div>
  )
}

export default ProductCard
