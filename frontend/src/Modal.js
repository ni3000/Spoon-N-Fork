import React from 'react'
import ReactDom from 'react-dom'

export default function Modal({ children, onClose }) {
    return ReactDom.createPortal(
        <>
            <div className="cart-modal-overlay" onClick={onClose} />
            <div className="cart-modal-panel" role="dialog" aria-modal="true" aria-label="Shopping cart">
                <button
                    type="button"
                    className="cart-modal-close"
                    aria-label="Close shopping cart"
                    onClick={onClose}
                >
                    &times;
                </button>
                {children}
            </div>
        </>,
        document.getElementById('cart-root')
    )
}
