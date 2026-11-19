import React from 'react'
import { ImSpoonKnife } from 'react-icons/im'

function Footer() {
    return (

        <div className=" text-center bg-success text-white fw-bold fs-3 mt-auto">
            {/* &copy; All Rights are Reserved &copy; */}
            {/* <br /> */}
            <p className='fst-italic fs'><ImSpoonKnife /> Spoon N Fork <ImSpoonKnife /></p>
        </div>

    )
}

export default Footer

