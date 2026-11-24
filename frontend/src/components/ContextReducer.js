import React, { useContext, createContext, useReducer } from 'react'

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const reducer = (state, action) => {
    switch (action.type) {
        case "ADD":
            return [...state, {
                id: action.id, name: action.name, qty: Number(action.qty), size: action.size, price: Number(action.price), img: action.img
            }];
        case "DROP":
            let empArray = []
            return empArray
        case "UPDATE":
            return state.map((food) => {
                if (food.id === action.id && food.size === action.size) {
                    return {
                        ...food,
                        qty: Number(action.qty) + food.qty,
                        price: Number(action.price) + food.price
                    };
                }
                return food;
            })
        case "CHANGE_QUANTITY":
            return state.flatMap((food) => {
                if (food.id !== action.id || food.size !== action.size) {
                    return [food];
                }

                const qty = food.qty + Number(action.delta);
                if (qty <= 0) {
                    return [];
                }

                const unitPrice = food.price / food.qty;
                return [{
                    ...food,
                    qty,
                    price: unitPrice * qty
                }];
            });
        default:
            console.error("Error in reducer ")
            return state
    }
}

export const CartProvider = ({ children }) => {

    const [state, dispatch] = useReducer(reducer, [])

    return (
        <div>
            <CartDispatchContext.Provider value={dispatch}>
                <CartStateContext.Provider value={state}>
                    {children}
                </CartStateContext.Provider>
            </CartDispatchContext.Provider>
        </div>
    )
}

export const useCart = () => useContext(CartStateContext)
export const useDispatchCart = () => useContext(CartDispatchContext)
