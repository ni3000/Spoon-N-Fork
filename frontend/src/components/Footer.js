import React from 'react'
import { ImSpoonKnife } from 'react-icons/im'

function Footer() {
    return (
        <footer className="app-footer">
            <p className="app-footer-brand">
                <ImSpoonKnife aria-hidden="true" /> Spoon N Fork <ImSpoonKnife aria-hidden="true" />
            </p>
            <p className="app-footer-tagline">Fresh flavors, happy moments.</p>
        </footer>

    )
}
export default Footer

