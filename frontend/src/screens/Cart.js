import React from 'react'
import { useCart, useDispatchCart } from '../components/ContextReducer';
export default function Cart() {
    const data = useCart();
    const dispatch = useDispatchCart();
    if (data.length === 0) {
        return (
            <div className="cart-empty">
                <div aria-hidden="true" style={{ fontSize: '2.5rem' }}>🛒</div>
                <h2 className="cart-title mt-3">Your cart is empty</h2>
                <p>Find something delicious and add it to your order.</p>
            </div>
        )
    }


    const handleCheckOut = async () => {
        const authToken = localStorage.getItem("authToken");
        if (!authToken) {
            alert("Please login before checking out");
            return;
        }
        try {
            let response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/auth/orderData`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': authToken
                },
                body: JSON.stringify({
                    order_data: data
                })
            });
            const result = await response.json();
            if (response.ok && result.success) {
                dispatch({ type: "DROP" })
                alert('Successfully placed your order');
            } else {
                alert(result.error || "Unable to place your order");
            }
        } catch (error) {
            alert("Unable to reach the server");
        }
    }

    const totalPrice = data.reduce((total, food) => total + food.price, 0)
    return (
        <div>

            <div className='cart-content'>
                <h2 className="cart-title mb-3">Your cart</h2>
                <div className="table-responsive">
                <table className='table table-hover cart-table align-middle'>
                    <thead>
                        <tr>
                            <th scope='col'>Sl. No</th>
                            <th scope='col'>Name</th>
                            <th scope='col'>Quantity</th>
                            <th scope='col'>Option</th>
                            <th scope='col'>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((food, index) => (
                            <tr key={`${food.id}-${food.size || index}`}>
                                <th scope='row'>{index + 1}</th>
                                <td>{food.name}</td>
                                <td>
                                    <div className="cart-quantity-control">
                                        <button
                                            type="button"
                                            className="cart-quantity-button"
                                            aria-label={`Decrease ${food.name} quantity`}
                                            onClick={() => dispatch({
                                                type: "CHANGE_QUANTITY",
                                                id: food.id,
                                                size: food.size,
                                                delta: -1
                                            })}
                                        >
                                            −
                                        </button>
                                        <output aria-label={`${food.name} quantity`}>{food.qty}</output>
                                        <button
                                            type="button"
                                            className="cart-quantity-button"
                                            aria-label={`Increase ${food.name} quantity`}
                                            onClick={() => dispatch({
                                                type: "CHANGE_QUANTITY",
                                                id: food.id,
                                                size: food.size,
                                                delta: 1
                                            })}
                                        >
                                            +
                                        </button>
                                    </div>
                                </td>
                                <td>{food.size}</td>
                                <td>{food.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>

                <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-4">
                    <h2 className='cart-total mb-0'>Total: ₹{totalPrice}/-</h2>
                    <button className='btn btn-success px-4 py-2' onClick={handleCheckOut}>Check out</button>
                </div>
            </div>
        </div>
    )
}

