import React, { useEffect, useRef, useState } from "react";
import { useDispatchCart, useCart } from "./ContextReducer";
import { useNavigate } from 'react-router-dom';
import fallbackImage from '../assets/images/food-placeholder.svg';

function Card({ foodItem, options = {} }) {
    const dispatch = useDispatchCart();
    const cart = useCart();
    const priceRef = useRef();
    const navigate = useNavigate();
    const priceOptions = Object.keys(options);
    const descriptionId = `food-description-${foodItem._id || foodItem.name.replace(/\s+/g, '-')}`;
    const [qty, setQty] = useState(1);
    const [size, setSize] = useState('');
    const finalPrice = Number.parseFloat(options[size] || 0) * Number(qty);

    useEffect(() => {
        if (priceRef.current) {
            setSize(priceRef.current.value);
        }
    }, []);

    const requireLogin = () => {
        if (!localStorage.getItem("authToken")) {
            navigate("/loginUser");
        }
    };

    const handleAddToCart = () => {
        const existingFood = cart.find((item) => item.id === foodItem._id && item.size === size);

        if (existingFood) {
            dispatch({ type: "UPDATE", id: foodItem._id, price: finalPrice, qty, size });
            return;
        }

        dispatch({
            type: "ADD",
            id: foodItem._id,
            name: foodItem.name,
            price: finalPrice,
            qty,
            size,
            img: foodItem.img
        });
    };

    return (
        <article className="card food-card h-100">
            <div className="food-card-image">
                <img
                    src={foodItem.img || fallbackImage}
                    className="card-img-top"
                    alt={foodItem.name}
                    aria-describedby={descriptionId}
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = fallbackImage;
                    }}
                />
                <div id={descriptionId} className="food-card-description" role="tooltip">
                    {foodItem.description || `${foodItem.name} prepared fresh with carefully selected ingredients.`}
                </div>
            </div>

            <div className="card-body">
                <span className="food-card-category">{foodItem.CategoryName}</span>
                <h3 className="food-card-title">{foodItem.name}</h3>

                <div className="food-card-controls">
                    <label className="food-card-field">
                        Quantity
                        <select
                            className="form-select"
                            aria-label={`Quantity for ${foodItem.name}`}
                            onClick={requireLogin}
                            onChange={(event) => setQty(event.target.value)}
                        >
                            {Array.from({ length: 6 }, (_, index) => (
                                <option key={index + 1} value={index + 1}>{index + 1}</option>
                            ))}
                        </select>
                    </label>
                    <label className="food-card-field">
                        Size
                        <select
                            className="form-select"
                            aria-label={`Size for ${foodItem.name}`}
                            ref={priceRef}
                            onClick={requireLogin}
                            onChange={(event) => setSize(event.target.value)}
                        >
                            {priceOptions.map((option) => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="food-card-price">₹{finalPrice}/-</div>
                <button className="btn btn-success food-card-add mt-auto" onClick={handleAddToCart}>
                    Add to cart
                </button>
            </div>
        </article>
    );
}

export default Card;
