import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { allProducts, categories } from '../data/mockData';
import './Catalog.css';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [priceSort, setPriceSort] = useState('default');
  const [filteredProducts, setFilteredProducts] = useState(allProducts);

  useEffect(() => {
    let result = allProducts;
    
    // Filter by Category
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }
    
    // Filter by Search Query
    if (searchQuery) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    // Sort by Price
    if (priceSort === 'low-high') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (priceSort === 'high-low') {
      result = [...result].sort((a, b) => b.price - a.price);
    }
    
    setFilteredProducts(result);
  }, [activeCategory, searchQuery, priceSort]);

  const handleCategoryClick = (id) => {
    setActiveCategory(id);
    if (id === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', id);
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="catalog-layout container animate-fade-in">
      <aside className="catalog-sidebar">
        <div className="filter-card glass">
          <div className="filter-header">
            <h3><Filter size={18} /> Filters</h3>
          </div>
          
          <div className="filter-section">
            <h4 className="filter-title">Categories</h4>
            <div className="filter-options">
              <label className="checkbox-label">
                <input 
                  type="radio" 
                  name="category" 
                  checked={activeCategory === 'all'} 
                  onChange={() => handleCategoryClick('all')} 
                />
                All Products
              </label>
              {categories.map(c => (
                <label key={c.id} className="checkbox-label">
                  <input 
                    type="radio" 
                    name="category" 
                    checked={activeCategory === c.id} 
                    onChange={() => handleCategoryClick(c.id)} 
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h4 className="filter-title">Price Range</h4>
            <input type="range" min="100" max="5000" className="price-slider" />
            <div className="price-labels">
              <span>₹100</span>
              <span>₹5000+</span>
            </div>
          </div>
        </div>
      </aside>
      
      <main className="catalog-main">
        <div className="catalog-header">
          <div>
            <h1 className="catalog-title">
              {activeCategory === 'all' 
                ? 'All Products' 
                : categories.find(c => c.id === activeCategory)?.name || 'Products'}
            </h1>
            <p className="catalog-results-count">Showing {filteredProducts.length} results</p>
          </div>
          
          <div className="catalog-controls">
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="sort-dropdown">
              <select onChange={(e) => setPriceSort(e.target.value)} value={priceSort}>
                <option value="default">Sort by: Default</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon-wrapper">
              <Search size={48} />
            </div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters to find what you're looking for.</p>
            <button className="btn btn-primary" onClick={() => {
              setSearchQuery('');
              handleCategoryClick('all');
            }}>Clear All Filters</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Catalog;
