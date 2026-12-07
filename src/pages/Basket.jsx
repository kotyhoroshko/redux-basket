import { useDispatch, useSelector } from 'react-redux'

function Basket() {

  const dispatch = useDispatch()
  const cart = useSelector((state) => state.basket.cart)
  const totalPrice = useSelector((state) => state.basket.totalPrice)

  function removeProductTotaly(product) {
    dispatch({ type: 'basket/removeTotalyFromBascet', payload: product });
  }

  function removeOne(product) {
    dispatch({ type: 'basket/removeFromBascet', payload: product });
  }
  function addOne(product) {
    dispatch({ type: 'basket/addToBasket', payload: product });
  }

  function countPrice(product) {
    const totalProductPrice = (product.price * product.qty * (1 - product.discount || 0)).toFixed(2);
    return totalProductPrice;
  }
  function getPriceWithDiscount(product) {
    if (product.discount) {
      const discountedPrice = product.price * (1 - product.discount);
      return discountedPrice.toFixed(2);
    }
  }

  function getPriceWithSuperDiscount(product) {
    const discountedPrice = product.price * (1 - product.superDiscount.discount);
    return discountedPrice.toFixed(2);
  }

  function countPriceWithSuperDiscount(product) {
    const totalProductPrice = ((product.qty - product.superDiscount.qty) * product.price * (1 - product.discount)).toFixed(2);
    return totalProductPrice;
  }

  function countSuperDiscount(product) {
    const totalProductPrice = (product.superDiscount.qty * product.price * (1 - product.superDiscount.discount)).toFixed(2);
    return totalProductPrice;
  }




  if (!cart.length) {
    return (
      <section id="center" className='basket'>
        <p>Basket is empty</p>
      </section>
    )
  }

  return (
    <section id="center" className='basket'>
      <h1>Basket</h1>
      <div className="products-container">
        {cart.map((product, index) => (
          <>
            {product.superDiscount.enabled ? (
              <>
                <div className="basket-product-card ">
                  <p>{index + 1}.</p>
                  <img src={product.url} alt={product.title} />
                  <p className="basket-product-card__title">{product.title}</p>
                  <button className="basket-product-card__add-to-cart" onClick={() => removeProductTotaly(product)}>Remove</button>
                  <button className="basket-product-card__add" onClick={() => removeOne(product)}>-</button>
                  <p className="basket-product-card__qty">{product.qty - product.superDiscount.qty + 'x'}</p>
                  <button className="basket-product-card__add" onClick={() => addOne(product)}>+</button>
                  <p className="basket-product-card__discount">{product.discount ? `-${product.discount * 100}%` : null}</p>
                  <div className={`basket-product-card__price-container ${product.discount ? 'discounted' : ''}`}>
                    <p className="basket-product-card__price">${product.price.toFixed(2)}</p>
                    <p className="basket-product-card__price basket-product-card__price--discounted">${getPriceWithDiscount(product)}</p>
                  </div>
                  <p className="basket-product-card__price">${countPriceWithSuperDiscount(product)}</p>
                </div>
                <div className="basket-product-card basket-product-card--super-discount">
                  <p className="basket-product-card__title"><b>SuperDiscount</b></p>
                  <button className="basket-product-card__add-to-cart" onClick={() => removeProductTotaly(product)}>Remove</button>
                  <button className="basket-product-card__add" onClick={() => removeOne(product)}>-</button>
                  <p className="basket-product-card__qty">{product.superDiscount.qty + 'x'}</p>
                  <button className="basket-product-card__add" onClick={() => addOne(product)}>+</button>
                  <p className="basket-product-card__discount">{`-${product.superDiscount.discount * 100}%`}</p>
                  <div className={`basket-product-card__price-container ${product.superDiscount.discount ? 'discounted' : ''}`}>
                    <p className="basket-product-card__price">${product.price.toFixed(2)}</p>
                    <p className="basket-product-card__price basket-product-card__price--discounted">${getPriceWithSuperDiscount(product)}</p>
                  </div>
                  <p className="basket-product-card__price">${countSuperDiscount(product)}</p>
                </div>
              </>
            )
              : (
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
              )}
          </>
        )
        )}
        <p className="basket-total">Total: <b>${totalPrice}</b></p>
      </div>
    </section>

  )
}

export default Basket
