import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import Footer from '../components/Footer'

function HomePage() {
    const [search, setSearch] = useState('');
    const [foodCat, setfoodCat] = useState([]);
    const [foodItem, setfoodItem] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    const loadData = async () => {
        try {
            let response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/foodData`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.error || 'Unable to load food');
            setfoodItem(data[0] || []);
            setfoodCat(data[1] || []);
        } catch (error) {
            setLoadError(error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, [])

    return (
        <div className='d-flex flex-column min-vh-100'>
            <Navbar />

            {/* 🔥 Carousel */}
            <div id="carouselExampleFade" className="flex-grow-1 carousel slide carousel-fade" data-bs-ride="carousel">

                <div className="carousel-caption" style={{ zIndex: "10" }}>
                    <div className="d-flex flex-column align-items-center">
                        <h2 className="text-white fw-bold mb-3">Discover Delicious Food</h2>
                        <input
                            className="form-control w-50"
                            type="search"
                            placeholder="Search food..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img
                            src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                            className="d-block w-100"
                            style={{ height: "400px", objectFit: "cover", filter: "brightness(50%)" }}
                            alt="restaurant"
                        />
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>

                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>

            {/* 🔍 Food Section */}
            <div className='container mt-4'>
                {loading && <h4 className='text-center mt-5'>Loading menu...</h4>}
                {!loading && loadError && <h4 className='text-center text-danger mt-5'>{loadError}</h4>}

                {/* When Searching */}
                {search !== "" ? (
                    <div className='row'>
                        {foodItem
                            .filter(item =>
                                item.name.toLowerCase().includes(search.toLowerCase())
                            )
                            .length > 0 ? (

                            foodItem
                                .filter(item =>
                                    item.name.toLowerCase().includes(search.toLowerCase())
                                )
                                .map(item => (
                                    <div key={item._id} className='col-12 col-md-6 col-lg-3'>
                                        <Card
                                            foodItem={item}
                                            options={item.options?.[0] || {}}
                                        />
                                    </div>
                                ))

                        ) : (
                            <h4 className='text-center text-danger mt-5'>
                                No Food Available
                            </h4>
                        )}
                    </div>
                ) : (

                    /* Normal Category View */
                    foodCat.length > 0 && foodCat.map((data) => (
                        <div className='row mb-3' key={data._id}>

                            <div className='fs-3 m-3 text-success fw-bold fst-italic'>
                                {data.CategoryName}
                            </div>

                            <hr />

                            {foodItem
                                .filter(item => item.CategoryName === data.CategoryName)
                                .map(item => (
                                    <div key={item._id} className='col-12 col-md-6 col-lg-3'>
                                        <Card
                                            foodItem={item}
                                            options={item.options?.[0] || {}}
                                        />
                                    </div>
                                ))}
                        </div>
                    ))
                )}

            </div>

            <hr />
            <Footer />
        </div>
    )
}

export default HomePage;