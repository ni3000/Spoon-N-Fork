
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

import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ImSpoonKnife } from 'react-icons/im'
import Modal from '../Modal';
import Cart from '../screens/Cart';
import Badge from 'react-bootstrap/Badge';
import { useCart } from './ContextReducer';

function Navbar() {
  const [cartView, setCartView] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [profileName, setProfileName] = useState('');
  const profileMenuRef = useRef(null);
  const firstName = profileName.trim().split(/\s+/)[0];
  let data = useCart()

  const navigate = useNavigate();

  useEffect(() => {
    let isCurrent = true;
    const authToken = localStorage.getItem('authToken');

    if (!authToken) {
      setProfileName('');
      return () => {
        isCurrent = false;
      };
    }

    const loadProfileName = async () => {
      try {
        const response = await fetch(
          `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/profile`,
          { headers: { 'auth-token': authToken } }
        );
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.error || 'Unable to load profile name');
        }

        if (isCurrent) setProfileName(result.user.name);
      } catch (error) {
        console.error(error);
      }
    };

    loadProfileName();
    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;

    const handlePointerDown = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [profileMenuOpen]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    setProfileMenuOpen(false);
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

            </ul>

            {(!localStorage.getItem('authToken'))
              ?
              <div className='d-flex'>
                <Link className='btn bg-white text-success mx-1' to='/loginUser'>Login</Link>
                <Link className='btn bg-white text-success mx-1' to='/createuser'>SignUp</Link>
              </div>
              :
              <div className="d-flex align-items-center">
                <button
                  type="button"
                  className='btn bg-white text-success mx-2'
                  aria-label="Open cart"
                  onClick={() => setCartView(true)}
                >
                  🛒
                  {data.length > 0 && <Badge className="ms-2" pill bg="danger">{data.length}</Badge>}
                </button>
                <div className="dropdown" ref={profileMenuRef}>
                  <button
                    type="button"
                    className="btn bg-white text-success mx-2 dropdown-toggle"
                    aria-expanded={profileMenuOpen}
                    aria-label={firstName ? `${firstName} profile menu` : 'Profile menu'}
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  >
                    👤{firstName && <span className="ms-2">{firstName}</span>}
                  </button>
                  {profileMenuOpen && (
                    <ul className="dropdown-menu dropdown-menu-end show">
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/profile"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          View Profile
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item"
                          to="/myOrders"
                          onClick={() => setProfileMenuOpen(false)}
                        >
                          My Orders
                        </Link>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      <li>
                        <button className="dropdown-item text-danger" onClick={handleLogout}>
                          Logout
                        </button>
                      </li>
                    </ul>
                  )}
                </div>
                {cartView ? <Modal onClose={() => setCartView(false)}><Cart /></Modal> : null}
              </div>
            }
          </div>
        </div>
      </nav>
    </div>
  )
};

export default Navbar;