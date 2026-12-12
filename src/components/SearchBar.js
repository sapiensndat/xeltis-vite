import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

function SearchBar() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const projects = [
      { name: 'DRC 2020-2022', description: 'Mapped 200 km², extracted $90K in minerals', path: '/projects' },
      { name: 'MozGIS 2025', description: '1TB/month satellite imagery for mining and agriculture', path: '/projects' },
      { name: 'NSIP GeoTrace', description: 'TRL 3-4, targeting £5M UK contracts by 2027', path: '/projects' },
      { name: 'Nova7', description: 'Real-time geospatial intelligence', path: '/nova7' },
    ];

    const results = projects.filter(project =>
      project.name.toLowerCase().includes(query.toLowerCase()) ||
      project.description.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length > 0) {
      navigate(results[0].path);
    } else {
      alert('No results found. Try searching for "Nova7", "DRC", or "MozGIS".');
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search Xeltis..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        required
      />
      <button type="submit" className="search-button">Search</button>
    </form>
  );
}

export default SearchBar;