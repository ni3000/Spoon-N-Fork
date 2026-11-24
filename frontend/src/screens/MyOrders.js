// import React, { useEffect, useState } from 'react'
// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'

// export default function MyOrders() {

//     const [orderData, setOrderData] = useState([])

//     const fetchMyOrder = async () => {
//         try {
//             const userEmail = localStorage.getItem("userEmail")

//             const res = await fetch("http://localhost:5000/api/auth/myOrderData", {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json'
//                 },
//                 body: JSON.stringify({
//                     email: userEmail,
//                 })
//             })

//             const response = await res.json()
//             console.log("Order data received:", response)

//             // Fixed: Now properly accessing orderData from response
//             setOrderData(response.orderData || [])
//         } catch (error) {
//             console.error("Error fetching orders:", error)
//         }
//     }

//     useEffect(() => {
//         fetchMyOrder()
//     }, [])

//     return (
//         <>
//             <div className="d-flex flex-column min-vh-100">
//                 <Navbar />
//                 <div className='container flex-grow-1'>
//                     <div className='row'>

//                         {orderData.length > 0 ? (
//                             orderData.slice(0).reverse().map((order, index) => {

//                                 let orderDate = ""
//                                 let orderTotal = 0

//                                 //Calculate total safely
//                                 order.forEach((item) => {
//                                     if (!item.Order_date) {
//                                         orderTotal += parseFloat(item.price) || 0
//                                     }
//                                 })

//                                 return (
//                                     <div key={index} className="w-100">

//                                         {/* Header with Date + Total */}
//                                         {order.map((item, i) => {
//                                             if (item.Order_date) {
//                                                 orderDate = item.Order_date
//                                                 return (
//                                                     <div key={`${index}-${i}`} className='m-auto mt-5 w-100'>
//                                                         <div className='d-flex justify-content-between align-items-center'>
//                                                             <h4 className='text-success fw-bold'>
//                                                                 Order Date: {orderDate}
//                                                             </h4>
//                                                             <h4 className='text-white bg-success px-3 py-2 rounded'>
//                                                                 Total: ₹{orderTotal}/-
//                                                             </h4>
//                                                         </div>
//                                                         <hr />
//                                                     </div>
//                                                 )
//                                             }

//                                             return null
//                                         })}

//                                         {/* Items */}
//                                         <div className="row">
//                                             {order.map((item, i) => {

//                                                 if (item.Order_date) return null

//                                                 return (
//                                                     <div key={`${index}-${i}`} className='col-12 col-md-6 col-lg-3'>
//                                                         <div className="card mt-3" style={{ width: "16rem", maxHeight: "360px" }}>
//                                                             <img
//                                                                 src={item.img}
//                                                                 className="card-img-top"
//                                                                 alt={item.name}
//                                                                 style={{ height: "120px", objectFit: "cover" }}
//                                                             />
//                                                             <div className="card-body">
//                                                                 <h5 className="card-title">{item.name}</h5>

//                                                                 <div className='container w-100 p-0'>
//                                                                     <span className='m-1'>Qty: {item.qty}</span>
//                                                                     <span className='m-1'>Size: {item.size}</span>
//                                                                     {/* <span className='m-1'>{orderDate}</span> */}

//                                                                     <div className='d-inline ms-2 fs-5'>
//                                                                         ₹{item.price}/-
//                                                                     </div>
//                                                                 </div>
//                                                             </div>
//                                                         </div>
//                                                     </div>
//                                                 )
//                                             })}
//                                         </div>

//                                     </div>
//                                 )
//                             })
//                         ) : (
//                             <div className='m-5 w-100 text-center fs-3'>
//                                 No orders found!
//                             </div>
//                         )
//                         }

//                     </div>
//                 </div>

//                 <div>
//             </div> <hr/>
//             <Footer />
//             </div>
//         </>
//     )
// }

// ===============================================================================================================================================

import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function MyOrders() {

    const [orderData, setOrderData] = useState([])
    const [currentTime, setCurrentTime] = useState(Date.now())

    const fetchMyOrder = async () => {
        try {
            const authToken = localStorage.getItem("authToken")
            if (!authToken) {
                setOrderData([])
                return
            }

            const res = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/auth/myOrderData`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'auth-token': authToken
                },
                body: JSON.stringify({})
            })

            const response = await res.json()
            setOrderData(response.orderData || [])
        } catch (error) {
            console.error("Error fetching orders:", error)
        }
    }

    useEffect(() => {
        fetchMyOrder()
    }, [])

    // 🔥 Live timer (updates every 1 min)
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(Date.now())
        }, 60000)

        return () => clearInterval(interval)
    }, [])

    // 🔥 Time ago function
    const timeAgo = (date) => {
        const seconds = Math.floor((currentTime - new Date(date)) / 1000)

        const intervals = [
            { label: 'year', seconds: 31536000 },
            { label: 'month', seconds: 2592000 },
            { label: 'day', seconds: 86400 },
            { label: 'hour', seconds: 3600 },
            { label: 'minute', seconds: 60 },
            { label: 'second', seconds: 1 }
        ]

        for (let i = 0; i < intervals.length; i++) {
            const interval = Math.floor(seconds / intervals[i].seconds)
            if (interval >= 1) {
                return `${interval} ${intervals[i].label}${interval > 1 ? 's' : ''} ago`
            }
        }

        return 'Just now'
    }

    return (
        <>
            <div className="d-flex flex-column min-vh-100">
                <Navbar />
                <main className='order-page flex-grow-1'>
                    <h1 className="page-title">Your orders</h1>
                    <div className='row'>

                        {orderData.length > 0 ? (

                            orderData.slice(0).reverse().map((order, index) => {

                                const orderTotal = order.items.reduce(
                                    (total, item) => total + (parseFloat(item.price) || 0),
                                    0
                                )

                                return (
                                    <section key={index} className="w-100 mb-5">

                                        {/* Header */}
                                        <div className='m-auto mb-4 w-100'>
                                            <div className='d-flex justify-content-between align-items-center'>

                                                <div>
                                                    <h4 className='text-success fw-bold mb-1'>
                                                        Order Placed: {timeAgo(order.orderDate)}
                                                    </h4>

                                                    <div className='text-muted' style={{ fontSize: "14px" }}>
                                                        {new Date(order.orderDate).toLocaleString('en-IN', {
                                                            day: '2-digit',
                                                            month: 'short',
                                                            year: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                            hour12: true
                                                        })}
                                                    </div>
                                                </div>

                                                <h4 className='order-total bg-light px-3 py-2 rounded mb-0'>
                                                    Total: ₹{orderTotal}/-
                                                </h4>
                                            </div>

                                            <hr />
                                        </div>

                                        {/* Items */}
                                        <div className="row g-4">
                                            {order.items.map((item, i) => (
                                                <div key={`${item.name}-${i}`} className='col-12 col-sm-6 col-lg-4 col-xl-3'>
                                                    <div className="card order-card h-100">
                                                        <img
                                                            src={item.img}
                                                            className="card-img-top"
                                                            alt={item.name}
                                                            style={{ height: "170px", objectFit: "cover" }}
                                                        />
                                                        <div className="card-body">
                                                            <h5 className="card-title">{item.name}</h5>

                                                            <div className='container w-100 p-0'>
                                                                <span className='m-1'>Qty: {item.qty}</span>
                                                                <span className='m-1'>Size: {item.size}</span>

                                                                <div className='d-inline ms-2 fs-5'>
                                                                    ₹{item.price}/-
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                    </section>
                                )
                            })

                        ) : (

                            <div className='order-empty-state w-100 text-center'>
                                No orders found!
                            </div>

                        )}

                    </div>
                </main>
                <hr />
                <Footer />
            </div>
        </>
    )
}