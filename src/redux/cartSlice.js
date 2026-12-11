import { createSlice } from "@reduxjs/toolkit";

const cartslice = createSlice({
    name: 'product',
    initialState: {
        cart: []
    },
    reducers: {
        addProducts: (state, action) => {
            const product = state.cart.find(item => item.product_name === action.payload.product_name)
            if (product) {
                const index = state.cart.findIndex(item => item.id === action.payload.id)
                state.cart[index].Qty += 1
                state.cart[index].order_price = state.cart[index].order_price / (state.cart[index].Qty - 1) * state.cart[index].Qty
                if (state.cart[index].sale !== null){
                    state.cart[index].sale = state.cart[index].sale / 100 * state.cart[index].product_price
                    console.log(state.cart[index].sale)
                }
            } else {
                state.cart.push(action.payload)
            }
            
        },
        increaseQty: (state, action) => {
            const index = state.cart.findIndex(item => item.id === action.payload.id)
            state.cart[index].Qty += 1
            state.cart[index].order_price = state.cart[index].order_price / (state.cart[index].Qty - 1) * state.cart[index].Qty
        },
        decreaseQty: (state, action) => {
            const index = state.cart.findIndex(item => item.id === action.payload.id)
            if (state.cart[index].Qty >= 1){
                state.cart[index].Qty -= 1
                state.cart[index].order_price -= state.cart[index].product_price
            } 
            if (state.cart[index].Qty == 0){
                state.cart.splice(index, 1)
            }
            
        },
        deleteProduct: (state, action) =>{
            const index = state.cart.findIndex(item => item.id === action.payload.id)
            state.cart.splice(index, 1)
        }

    }
})

export const { addProducts, increaseQty, decreaseQty, deleteProduct } = cartslice.actions;
export default cartslice.reducer