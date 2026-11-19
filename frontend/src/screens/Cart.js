import React from 'react'
import { RiDeleteBin2Line } from 'react-icons/ri'
import { useCart, useDispatchCart } from '../components/ContextReducer';
export default function Cart() {
    let data = useCart();
    let dispatch = useDispatchCart();
    if (data.length === 0) {
        return (
            <div>
                <div className='m-5 w-100 text-center fs-3'>The Cart is Empty!</div>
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

    let totalPrice = data.reduce((total, food) => total + food.price, 0)
    return (
        <div>

            {console.log(data)}

            <div className='container m-auto mt-5 table-responsive table-responsive-sm table-responsive-md'>
                <table className='table table-hover'>
                    <thead className='text-success fs-4 fst-italic'>
                        <tr>
                            <th scope='col'>Sl. No</th>
                            <th scope='col'>Name</th>
                            <th scope='col'>Quantity</th>
                            <th scope='col'>Option</th>
                            <th scope='col'>Amount</th>
                            <th scope='col'></th>
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((food, index) => (
                            <tr key={food._id || index}>
                                <th scope='row'>{index + 1}</th>
                                <td>{food.name}</td>
                                <td>{food.qty}</td>
                                <td>{food.size}</td>
                                <td>{food.price}</td>
                                <td>
                                    <button type="button" className="btn p-0">
                                        <RiDeleteBin2Line
                                            onClick={() => dispatch({
                                                type: "REMOVE",
                                                index
                                            })}
                                        />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div>
                    <h1 className='fs-2 text-white fst-italic'> Total Price: ₹{totalPrice}/- </h1>
                </div>

                <div>
                    <button className='btn bg-success mt-5' onClick={handleCheckOut}> Check Out </button>
                </div>
            </div>
        </div>
    )
}

