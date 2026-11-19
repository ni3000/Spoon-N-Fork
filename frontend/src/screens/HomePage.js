import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Card from '../components/Card'
import Footer from '../components/Footer'
import { getFoodDetails } from '../data/foodCatalog'

const RECENT_SEARCHES_KEY = 'recentFoodSearches'
const RECENT_SEARCH_LIMIT = 5

const getSearchText = (item) => [
    item.name,
    item.CategoryName,
    item.description,
    item.Description,
    item.desc
].filter((value) => typeof value === 'string').join(' ').toLocaleLowerCase()

const getLowestPrice = (item) => {
    const prices = Object.values(item.options?.[0] || {})
        .map((price) => Number.parseFloat(price))
        .filter(Number.isFinite)

    return prices.length > 0 ? Math.min(...prices) : null
}

const readRecentSearches = () => {
    try {
        const searches = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) || '[]')
        return Array.isArray(searches)
            ? searches.filter((search) => typeof search === 'string').slice(0, RECENT_SEARCH_LIMIT)
            : []
    } catch (error) {
        console.warn('Unable to read recent food searches', error)
        return []
    }
}

function HomePage() {
    const [search, setSearch] = useState('')
    const [foodCat, setfoodCat] = useState([])
    const [foodItem, setfoodItem] = useState([])
    const [loading, setLoading] = useState(true)
    const [loadError, setLoadError] = useState('')
    const [selectedCategories, setSelectedCategories] = useState([])
    const [sortBy, setSortBy] = useState('default')
    const [recentSearches, setRecentSearches] = useState(readRecentSearches)

    const loadData = async () => {
        try {
            const response = await fetch(`${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/foodData`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()
            if (!response.ok) throw new Error(data.error || 'Unable to load food')
            setfoodItem((data[0] || []).map((item) => {
                const foodDetails = getFoodDetails(item.name)
                return foodDetails ? { ...item, ...foodDetails } : item
            }))
            setfoodCat(data[1] || [])
        } catch (error) {
            setLoadError(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    const normalizedSearch = search.trim().toLocaleLowerCase()
    const matchingSuggestions = normalizedSearch
        ? [...new Set(foodItem
            .filter((item) => getSearchText(item).includes(normalizedSearch))
            .map((item) => item.name)
            .filter(Boolean))]
            .slice(0, 8)
        : []

    const filteredFood = foodItem.filter((item) => {
        const matchesSearch = !normalizedSearch || getSearchText(item).includes(normalizedSearch)
        const matchesCategory = selectedCategories.length === 0 ||
            selectedCategories.includes(item.CategoryName)
        return matchesSearch && matchesCategory
    })

    const sortedFood = [...filteredFood].sort((first, second) => {
        if (sortBy === 'name-asc') {
            return (first.name || '').localeCompare(second.name || '')
        }
        if (sortBy === 'price-asc' || sortBy === 'price-desc') {
            const firstPrice = getLowestPrice(first)
            const secondPrice = getLowestPrice(second)
            if (firstPrice === null) return secondPrice === null ? 0 : 1
            if (secondPrice === null) return -1
            return sortBy === 'price-asc' ? firstPrice - secondPrice : secondPrice - firstPrice
        }
        return 0
    })

    const toggleCategory = (categoryName) => {
        setSelectedCategories((categories) => (
            categories.includes(categoryName)
                ? categories.filter((category) => category !== categoryName)
                : [...categories, categoryName]
        ))
    }

    const recordSearch = (event) => {
        event.preventDefault()
        const query = search.trim()
        if (!query) return

        const updatedSearches = [
            query,
            ...recentSearches.filter((recentSearch) => recentSearch.toLocaleLowerCase() !== query.toLocaleLowerCase())
        ].slice(0, RECENT_SEARCH_LIMIT)
        setRecentSearches(updatedSearches)
        try {
            localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches))
        } catch (error) {
            console.error('Unable to save recent food searches', error)
        }
        setSearch(query)
    }

    const clearRecentSearches = () => {
        setRecentSearches([])
        try {
            localStorage.removeItem(RECENT_SEARCHES_KEY)
        } catch (error) {
            console.error('Unable to clear recent food searches', error)
        }
    }

    const showCategorySections = !normalizedSearch && sortBy === 'default'

    return (
        <div className='d-flex flex-column min-vh-100'>
            <Navbar />

            <div id="carouselExampleFade" className="flex-grow-1 carousel slide carousel-fade" data-bs-ride="carousel">
                <div className="carousel-caption" style={{ zIndex: "10" }}>
                    <div className="d-flex flex-column align-items-center">
                        <h2 className="text-white fw-bold mb-3">Discover Delicious Food</h2>
                        <form className="d-flex gap-2 w-75" role="search" onSubmit={recordSearch}>
                            <input
                                className="form-control"
                                type="search"
                                placeholder="Search food, category, or description..."
                                aria-label="Search menu"
                                list="food-search-suggestions"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                            />
                            <datalist id="food-search-suggestions">
                                {matchingSuggestions.map((name) => (
                                    <option key={name} value={name} />
                                ))}
                            </datalist>
                            <button className="btn btn-success" type="submit">Search</button>
                        </form>

                        {recentSearches.length > 0 && (
                            <div className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-3">
                                <span className="text-white">Recent:</span>
                                {recentSearches.map((recentSearch) => (
                                    <button
                                        key={recentSearch}
                                        type="button"
                                        className="btn btn-sm btn-outline-light"
                                        onClick={() => setSearch(recentSearch)}
                                    >
                                        {recentSearch}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    className="btn btn-sm btn-link text-white"
                                    onClick={clearRecentSearches}
                                >
                                    Clear
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img
                            src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                            className="d-block w-100"
                            style={{ height: "400px", objectFit: "cover", filter: "brightness(50%)" }}
                            alt="Restaurant dining table"
                        />
                    </div>
                </div>

                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev" aria-label="Previous slide">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next" aria-label="Next slide">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>

            <div className='container mt-4'>
                {foodCat.length > 0 && (
                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                        <div className="d-flex flex-wrap align-items-center gap-2" aria-label="Filter menu by category">
                            <span className="fw-bold">Categories:</span>
                            <button
                                type="button"
                                className={`btn btn-sm ${selectedCategories.length === 0 ? 'btn-success' : 'btn-outline-success'}`}
                                aria-pressed={selectedCategories.length === 0}
                                onClick={() => setSelectedCategories([])}
                            >
                                All
                            </button>
                            {foodCat.map((category) => (
                                <button
                                    key={category._id || category.CategoryName}
                                    type="button"
                                    className={`btn btn-sm ${selectedCategories.includes(category.CategoryName) ? 'btn-success' : 'btn-outline-success'}`}
                                    aria-pressed={selectedCategories.includes(category.CategoryName)}
                                    onClick={() => toggleCategory(category.CategoryName)}
                                >
                                    {category.CategoryName}
                                </button>
                            ))}
                        </div>

                        <div className="d-flex align-items-center gap-2">
                            <label htmlFor="food-sort" className="form-label mb-0">Sort by:</label>
                            <select
                                id="food-sort"
                                className="form-select"
                                value={sortBy}
                                onChange={(event) => setSortBy(event.target.value)}
                            >
                                <option value="default">Default</option>
                                <option value="name-asc">Name: A to Z</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                )}

                {loading && <h4 className='text-center mt-5'>Loading menu...</h4>}
                {!loading && loadError && <h4 className='text-center text-danger mt-5'>{loadError}</h4>}
                {!loading && !loadError && sortedFood.length === 0 && (
                    <h4 className='text-center text-danger mt-5'>No food found. Try another search or category.</h4>
                )}

                {!loading && !loadError && sortedFood.length > 0 && showCategorySections && (
                    foodCat.map((category) => {
                        const categoryItems = sortedFood.filter((item) => item.CategoryName === category.CategoryName)
                        if (categoryItems.length === 0) return null

                        return (
                            <div className='row mb-3' key={category._id || category.CategoryName}>
                                <div className='fs-3 m-3 text-success fw-bold fst-italic'>
                                    {category.CategoryName}
                                </div>
                                <hr />
                                {categoryItems.map((item) => (
                                    <div key={item._id} className='col-12 col-md-6 col-lg-3'>
                                        <Card foodItem={item} options={item.options?.[0] || {}} />
                                    </div>
                                ))}
                            </div>
                        )
                    })
                )}

                {!loading && !loadError && sortedFood.length > 0 && !showCategorySections && (
                    <div className='row'>
                        {sortedFood.map((item) => (
                            <div key={item._id} className='col-12 col-md-6 col-lg-3'>
                                <Card foodItem={item} options={item.options?.[0] || {}} />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <hr />
            <Footer />
        </div>
    )
}

export default HomePage
