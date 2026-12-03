import { configureStore, createSlice } from '@reduxjs/toolkit'

function isProductInCart(product, cart) {
    return cart.some(item => item.id === product.id);
}

function increaseProductQty(product) {
    product.qty++;
}

function countTotalPrice(productsList) {
    handleDiscount(productsList)
    return productsList.reduce((total, product) => total + (product.price * product.qty * (1 - product.discount || 0)), 0).toFixed(2);
}

function handleDiscount(cart) {
    // console.log('----',cart[0].discount)
        cart.forEach(product => { product.discount = .1 })
        cart[0] && (cart[0].discount = .3)
        cart[1] && (cart[1].discount = .25)
        cart[4] && (cart[4].discount = .5)
        handleSuperDiscount(cart)
    }

function handleSuperDiscount(cart) {
    cart.forEach(product => {
        if (product.qty > 10) {
            product.superDiscount = true;
        }
    });
}

// cart.forEach(product => { product.qty >10 ? product.discount = .45 : null })


const basketSlice = createSlice({
    name: 'basket',
    initialState: { cart: [], totalPrice: 0 },
    reducers: {
        addToBasket: (state, action) => {
            let currentProduct = state.cart.find(item => item.id === action.payload.id);
            isProductInCart(action.payload, state.cart) ?
                increaseProductQty(currentProduct) :
                state.cart.push({ ...action.payload, qty: 1 })
            state.totalPrice = countTotalPrice(state.cart);
        },
        removeFromBascet: (state, action) => {
            let currentProduct = state.cart.find(item => item.id === action.payload.id);
            currentProduct.qty--;
            if (currentProduct.qty < 1) {
                state.cart = state.cart.filter(item => item.id !== action.payload.id)
            }
            state.totalPrice = countTotalPrice(state.cart);
        },
        removeTotalyFromBascet: (state, action) => {
            let currentProduct = state.cart.find(item => item.id === action.payload.id);
            currentProduct.qty = 0;
            state.cart = state.cart.filter(item => item.id !== action.payload.id)
            state.totalPrice = countTotalPrice(state.cart);
        },
        addSuperDiscount: (state, action) => {
            console.log(product)
            
            state.cart.push()

            state.totalPrice = countTotalPrice(state.cart);
        }
    }
})

export const { addToBasket } = basketSlice.actions

// function addSuperDiscount(produc) {
//     // let productWithSuperDiscount = product

//     console.log(basketSlice.getInitialState())
//     console.log('fdfdfdf',basketSlice.getState().)

//     // productWithSuperDiscount.qty = product.qty - 10
//     // productWithSuperDiscount.discount = .45



// }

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