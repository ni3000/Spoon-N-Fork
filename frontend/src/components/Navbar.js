
// import React, { useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { ImSpoonKnife } from 'react-icons/im'
// import Modal from '../Modal';
// import Cart from '../screens/Cart';
// import Badge from 'react-bootstrap/Badge';
// import { useCart } from './ContextReducer';


// function Navbar() {

//   const [cartView, setCartView] = useState(false);
//   let data = useCart()

//   const navigate = useNavigate();
//   const handleLogout = () => {
//     localStorage.removeItem('authToken');
//     navigate("/loginUser");
//   }

//   return (
//     <div>
//       <nav className="navbar navbar-expand-lg navbar-light bg-success position-sticky" style={{ boxShadow: "0px 10px 20px black", filter: 'blur(20)', position: "fixed", zIndex: "10", width: "100%" }}>
//         <div className="container-fluid">
//           <Link className="navbar-brand fs-2 fst-italic fw-bold text-white" to="/"><ImSpoonKnife /> Spoon N Fork</Link>
//           <button className='navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#navbarNav">
//             <span className='navbar-toggler-icon'></span>
//           </button>

//           <div className='collapse navbar-collapse' id="navbarNav">
//             <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
//               <li className='nav-item'>
//                 <Link className='nav-link active fs-4 fw-light text-white' aria-current="page" to="/">Home</Link>
//               </li>

//               {/*  */}




//             </ul>

//             {(!localStorage.getItem('authToken'))
//               ?
//               <div className='d-flex'>
//                 <Link className='btn bg-white text-success mx-1' to='/loginUser'>Login</Link>
//                 <Link className='btn bg-white text-success mx-1' to='/createuser'>SignUp</Link>
//               </div>
//               :
//               <div>
//                 <div className='btn bg-white text-success mx-2' onClick={() => setCartView(true)}>
//                   My Cart {" "}
//                   <Badge pill bg="danger">
//                     {data.length}
//                   </Badge>

//                 </div>
//                 {cartView ? <Modal onClose={() => setCartView(false)}><Cart /></Modal> : null}
//                 <Link to="/">
//                   <div className='btn bg-white text-danger mx-2' onClick={handleLogout}>
//                     Logout
//                   </div></Link>
//               </div>
//             }
//           </div>



//         </div>


//       </nav>
//     </div>
//   )
// };

// export default Navbar;














































// // {(localStorage.getItem('authToken'))
// // ? <Link className='nav-link active fs-5 text-white' aria-current="page" to="/myOrder">My Orders</Link>
// // : ""}

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ImSpoonKnife } from 'react-icons/im'
import Modal from '../Modal';
import Cart from '../screens/Cart';
import Badge from 'react-bootstrap/Badge';
import { useCart } from './ContextReducer';

function Navbar() {
  const [cartView, setCartView] = useState(false);
  let data = useCart()

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    navigate("/loginUser");
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-success position-sticky"
        style={{ boxShadow: "0px 10px 20px black", filter: 'blur(20)', position: "fixed", zIndex: "10", width: "100%" }}>
        <div className="container-fluid">
          <Link className="navbar-brand fs-2 fst-italic fw-bold text-white" to="/">
            <ImSpoonKnife /> Spoon N Fork
          </Link>
          <button className='navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className='navbar-toggler-icon'></span>
          </button>

          <div className='collapse navbar-collapse' id="navbarNav">
            <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
              <li className='nav-item'>
                <Link className='nav-link active fs-4 fw-light text-white' aria-current="page" to="/">Home</Link>
              </li>

              {(localStorage.getItem('authToken'))
                ? <>
                  <li className='nav-item'>
                    <Link className='nav-link active fs-4 fw-light text-white' aria-current="page" to="/myOrders">Orders</Link>
                  </li>
                  <li className='nav-item'>
                    <Link className='nav-link active fs-4 fw-light text-white' aria-current="page" to="/profile">Profile</Link>
                  </li>
                </>
                : ""}
            </ul>

            {(!localStorage.getItem('authToken'))
              ?
              <div className='d-flex'>
                <Link className='btn bg-white text-success mx-1' to='/loginUser'>Login</Link>
                <Link className='btn bg-white text-success mx-1' to='/createuser'>SignUp</Link>
              </div>
              :
              <div>
                <div className='btn bg-white text-success mx-2' onClick={() => setCartView(true)}>
                  My Cart {" "}
                  <Badge pill bg="danger">{data.length}</Badge>
                </div>
                {cartView ? <Modal onClose={() => setCartView(false)}><Cart /></Modal> : null}
                <Link to="/">
                  <div className='btn bg-white text-danger mx-2' onClick={handleLogout}>Logout</div>
                </Link>
              </div>
            }
          </div>
        </div>
      </nav>
    </div>
  )
};

export default Navbar;