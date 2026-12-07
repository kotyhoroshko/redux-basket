import { configureStore, createSlice } from '@reduxjs/toolkit'

const discounts = {
    first: .3,
    second: .25,
    fifth: .5,
    super: .45,
    superQty: 10
}

function isProductInCart(product, cart) {
    return cart.some(item => item.id === product.id);
}

function countTotalPrice(productsList) {
    handleDiscount(productsList)
    return productsList.reduce((total, product) => total + countProductTotalPrice(product), 0).toFixed(2);
}

function countProductTotalPrice(product) {
    if (!product.superDiscount.enabled) {
        return product.price * product.qty * (1 - product.discount)
    }
    return countPriceWithSuperDiscount(product);
}

function countPriceWithSuperDiscount(product) {
    let productTotlaPrice = product.price * discounts.superQty * (1 - product.discount);
    productTotlaPrice += (product.qty - discounts.superQty) * product.price * (1 - discounts.super);
    return productTotlaPrice;
}

function handleDiscount(cart) {
    cart.forEach(product => { product.discount = .1 })
    cart[0] && (cart[0].discount = discounts.first)
    cart[1] && (cart[1].discount = discounts.second)
    cart[4] && (cart[4].discount = discounts.fifth)
    handleSuperDiscount(cart)
}

function handleSuperDiscount(cart) {
    cart.forEach(product => {
        if (product.qty > discounts.superQty) {
            product.superDiscount.enabled = true;
            product.superDiscount.qty = product.qty - discounts.superQty;
            product.superDiscount.discount = discounts.super;
        }
    });
}


const basketSlice = createSlice({
    name: 'basket',
    initialState: { cart: [], totalPrice: 0 },
    reducers: {
        addToBasket: (state, action) => {
            let currentProduct = state.cart.find(item => item.id === action.payload.id);
            isProductInCart(action.payload, state.cart) ?
                currentProduct.qty++ :
                state.cart.push({ ...action.payload, qty: 1 })
            state.totalPrice = countTotalPrice(state.cart);
        },
        removeFromBascet: (state, action) => {
            let currentProduct = state.cart.find(item => item.id === action.payload.id);
            currentProduct.qty--;
            currentProduct.qty <= discounts.superQty ?
                currentProduct.superDiscount.enabled = false : null;
            currentProduct.qty < 1 ?
                state.cart = state.cart.filter(item => item.id !== action.payload.id) : null;
            state.totalPrice = countTotalPrice(state.cart);
        },
        removeTotalyFromBascet: (state, action) => {
            let currentProduct = state.cart.find(item => item.id === action.payload.id);
            currentProduct.qty = 0;
            currentProduct.superDiscount.enabled = false;
            state.cart = state.cart.filter(item => item.id !== action.payload.id)
            state.totalPrice = countTotalPrice(state.cart);
        }
    }
})

export const { addToBasket } = basketSlice.actions


let productsSlice = createSlice({
    name: 'products',
    initialState: { items: [] },
    reducers: {
        setProducts: (state, action) => { state.items = action.payload },
    },
})

export const { setProducts } = productsSlice.actions

export const store = configureStore({
    reducer: {
        basket: basketSlice.reducer,
        products: productsSlice.reducer
    },
})