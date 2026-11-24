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

            <section className="food-hero">
                <img
                    src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                    className="food-hero-image"
                    alt=""
                />
                <div className="food-hero-content">
                    <span className="food-hero-eyebrow">Freshly prepared, made for sharing</span>
                    <h1 className="food-hero-title">Good food,<br /><span>good mood.</span></h1>
                    <p className="food-hero-subtitle">Find your next favorite from our kitchen. Made fresh and delivered with care.</p>
                    <div className="d-flex flex-column align-items-start">
                        <form className="food-search-form d-flex gap-2" role="search" onSubmit={recordSearch}>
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
                            <div className="recent-searches d-flex flex-wrap align-items-center gap-2">
                                <span className="recent-searches-label">Recent:</span>
                                {recentSearches.map((recentSearch) => (
                                    <button
                                        key={recentSearch}
                                        type="button"
                                        className="btn btn-sm btn-outline-light recent-search-button"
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
            </section>

            <main className="menu-main">
            <div className='container'>
                <div className="menu-intro">
                    <span className="food-hero-eyebrow">Made fresh for you</span>
                    <h2>Explore the menu</h2>
                </div>
                {foodCat.length > 0 && (
                    <div className="menu-toolbar">
                        <div className="category-filters" aria-label="Filter menu by category">
                            <span className="category-filter-label">Browse:</span>
                            <button
                                type="button"
                                className={`btn btn-sm category-filter-button ${selectedCategories.length === 0 ? 'btn-success' : 'btn-outline-success'}`}
                                aria-pressed={selectedCategories.length === 0}
                                onClick={() => setSelectedCategories([])}
                            >
                                All
                            </button>
                            {foodCat.map((category) => (
                                <button
                                    key={category._id || category.CategoryName}
                                    type="button"
                                    className={`btn btn-sm category-filter-button ${selectedCategories.includes(category.CategoryName) ? 'btn-success' : 'btn-outline-success'}`}
                                    aria-pressed={selectedCategories.includes(category.CategoryName)}
                                    onClick={() => toggleCategory(category.CategoryName)}
                                >
                                    {category.CategoryName}
                                </button>
                            ))}
                        </div>

                        <div className="menu-sort">
                            <label htmlFor="food-sort" className="sort-label">Sort by</label>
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
                            <section className='menu-category-section' key={category._id || category.CategoryName}>
                                <h2 className='menu-category-heading'>
                                    {category.CategoryName}
                                </h2>
                                <div className="row g-4">
                                    {categoryItems.map((item) => (
                                        <div key={item._id} className='col-12 col-sm-6 col-lg-4 col-xl-3'>
                                            <Card foodItem={item} options={item.options?.[0] || {}} />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )
                    })
                )}

                {!loading && !loadError && sortedFood.length > 0 && !showCategorySections && (
                    <div className='row'>
                        {sortedFood.map((item) => (
                            <div key={item._id} className='col-12 col-sm-6 col-lg-4 col-xl-3 mb-4'>
                                <Card foodItem={item} options={item.options?.[0] || {}} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
            </main>

            <Footer />
        </div>
    )
}

export default HomePage
