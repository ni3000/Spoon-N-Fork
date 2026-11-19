
import React, { useEffect, useRef, useState } from "react";
import { useDispatchCart, useCart } from "./ContextReducer";
import { useNavigate } from 'react-router-dom'
import fallbackImage from '../assets/images/food-placeholder.svg'


function Card(props) {
    //console.log(props.foodName)
    let dispatch = useDispatchCart();
    let data = useCart()
    let priceRef = useRef()
    let navigate = useNavigate()
    let options = props.options;
    let priceOptions = Object.keys(options);
    const foodDescriptionId = `food-description-${props.foodItem._id || props.foodItem.name.replace(/\s+/g, '-')}`;
    //let foodItem = props.foodItems;
    //console.log(priceOptions);
    //let foodItem = props.item;
    //console.log(props.item);
    const [qty, setQty] = useState(1);
    const [size, setSize] = useState("");

    const handleClick = () => {
        if (!localStorage.getItem("authToken")) {
            navigate("/loginUser")
        }
    }
    const handleQty = (e) => {
        setQty(e.target.value);
    }
    const handleOptions = (e) => {
        setSize(e.target.value);
    }

    const handleAddToCart = async () => {

        let food = null
        for (const item of data) {
            if (item.id === props.foodItem._id && item.size === size) {
                food = item;
                break;
            }
            // Swal.fire("Item Added");
        }
        //console.log(food)
        //console.log(new Date())

        if (food) {
            if (food.size === size) {
                await dispatch({ type: "UPDATE", id: props.foodItem._id, price: finalPrice, qty: qty })
                return
            }
            else if (food.size !== size) {
                await dispatch({ type: "ADD", id: props.foodItem._id, name: props.foodItem.name, price: finalPrice, qty: qty, size: size, img: props.ImgSrc })
                console.log("Size different so simply ADD one more to the list")
                return
            }
            return
        }

        await dispatch({
            type: "ADD", id: props.foodItem._id, name: props.foodItem.name, price: finalPrice, qty: qty, size: size, img: props.foodItem.img

        })
        //await console.log(data)
    }

    useEffect(() => {
        setSize(priceRef.current.value)
    }, [])

    let finalPrice = qty * parseInt(options[size])

    return (
        <div className="m-2 w-25">
            <div className="card food-card m-3" style={{ width: "18rem", maxHeight: "360px" }}>
                <div className="food-card-image">
                    <img
                        src={props.foodItem.img || fallbackImage}
                        className="card-img-top"
                        alt={props.foodItem.name}
                        aria-describedby={foodDescriptionId}
                        style={{ height: "170px", objectFit: "cover" }}
                        onError={(event) => {
                            event.currentTarget.onerror = null
                            event.currentTarget.src = fallbackImage
                        }}
                    />
                    <div id={foodDescriptionId} className="food-card-description" role="tooltip">
                        {props.foodItem.description || `${props.foodItem.name} prepared fresh with carefully selected ingredients.`}
                    </div>
                </div>

                <div className="card-body">
                    <h5 className="card-title">{props.foodItem.name}</h5>
                    <div className='container w-100 p-0' style={{ height: "38px" }}>
                        <select className="m-2 h-100 w-20 bg-success fst-italic text-white rounded" style={{ select: "#FF0000" }} onClick={handleClick} onChange={handleQty}>
                            {Array.from(Array(6), (e, i) => {
                                return (
                                    <option key={i + 1} value={i + 1}>{i + 1}</option>)
                            })}
                        </select>
                        <select className="m-2 h-100 bg-success fst-italic text-white rounded" style={{ select: "#FF0000" }} ref={priceRef} onClick={handleClick} onChange={handleOptions}>
                            {priceOptions.map((i) => {
                                return <option key={i} value={i}>{i}</option>
                            })}
                        </select>
                        <div className=' d-inline ms-2 h-100 w-25 fs-5' >
                            Price: ₹{finalPrice}/-
                        </div>
                    </div>
                </div>
                <hr></hr>
                <button className={`btn btn-success fst-italic text-white justify-center mt-0 m-1 w-50`} onClick={handleAddToCart}>Add to Cart</button>
            </div>
        </div>

    );
}

export default Card;
