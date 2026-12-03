import { useSelector } from 'react-redux'

function MiniBasket() {

  const productsList = useSelector((state) => state.basket.cart)
  const totalPrice = useSelector((state) => state.basket.totalPrice)

  // console.log(`MiniBasket:`, productsList, totalPrice);  

  return (
    <div className="mini-basket">
      <p>{productsList.length } - ${totalPrice}</p>
    </div>
  )
}

export default MiniBasket
