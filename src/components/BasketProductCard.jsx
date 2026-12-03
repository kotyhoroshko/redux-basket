import { useDispatch, useSelector } from 'react-redux'

function BasketProductCardSuper({ product, index }) {

  return (
    <>
    <div className="basket-product-card ">
      <p>{index + 1}.</p>
      <img src={product.url} alt={product.title} />
      <p className="basket-product-card__title">{product.title}</p>
      <button className="basket-product-card__add-to-cart" onClick={() => removeProductTotaly(product)}>Remove</button>
      <button className="basket-product-card__add" onClick={() => removeOne(product)}>-</button>
      <p className="basket-product-card__qty">{product.qty + 'x'}</p>
      <button className="basket-product-card__add" onClick={() => addOne(product)}>+</button>
      <p className="basket-product-card__discount">{product.discount ? `-${product.discount * 100}%` : null}</p>
      <div className={`basket-product-card__price-container ${product.discount ? 'discounted' : ''}`}>
        <p className="basket-product-card__price">${product.price.toFixed(2)}</p>
        <p className="basket-product-card__price basket-product-card__price--discounted">${getPriceWithDiscount(product)}</p>
      </div>
      <p className="basket-product-card__price">${countPrice(product)}</p>
    </div>
    <div className="basket-product-card ">
      <p>{index + 1}.1.</p>
      <img src={product.url} alt={product.title} />
      <p className="basket-product-card__title">{product.title}</p>
      <button className="basket-product-card__add-to-cart" onClick={() => removeProductTotaly(product)}>Remove</button>
      <button className="basket-product-card__add" onClick={() => removeOne(product)}>-</button>
      <p className="basket-product-card__qty">{product.qty + 'x'}</p>
      <button className="basket-product-card__add" onClick={() => addOne(product)}>+</button>
      <p className="basket-product-card__discount">{product.discount ? `-${product.discount * 100}%` : null}</p>
      <div className={`basket-product-card__price-container ${product.discount ? 'discounted' : ''}`}>
        <p className="basket-product-card__price">${product.price.toFixed(2)}</p>
        <p className="basket-product-card__price basket-product-card__price--discounted">${getPriceWithDiscount(product)}</p>
      </div>
      <p className="basket-product-card__price">${countPrice(product)}</p>
    </div>
</>
  )
}

export default BasketProductCardSuper
