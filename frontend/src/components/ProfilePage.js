import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProfilePage = () => {
  const [items, setItems] = useState([]); // Store the data (e.g., users or posts)
  const [currentPage, setCurrentPage] = useState(1); // Track the current page
  const [itemsPerPage, setItemsPerPage] = useState(5); // Number of items per page
  const [totalItems, setTotalItems] = useState(0); // Total number of items (can be fetched from the backend)
  const [searchTerm, setSearchTerm] = useState(''); // Search term for filtering data
  const [filteredItems, setFilteredItems] = useState([]); // Filtered data based on search term

  useEffect(() => {
    // Fetch data from the server (this should be done on your backend)
    axios.get('/api/items') // Replace this with your actual API endpoint
      .then(response => {
        setItems(response.data.items);
        setTotalItems(response.data.totalItems);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      });
  }, []);

  useEffect(() => {
    // Filter items based on the search term
    if (searchTerm) {
      setFilteredItems(items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase())));
    } else {
      setFilteredItems(items);
    }
  }, [searchTerm, items]);

  // Get current items for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value); // Update the search term
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber); // Update the page number
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div>
      <h2>Profile Page</h2>

      {/* Search bar */}
      <input 
        type="text" 
        placeholder="Search..." 
        value={searchTerm} 
        onChange={handleSearchChange} 
      />

      {/* Display list of items (e.g., users, posts) */}
      <div>
        {currentItems.length > 0 ? (
          currentItems.map(item => (
            <div key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          ))
        ) : (
          <p>No items found</p>
        )}
      </div>

      {/* Pagination */}
      <div>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(pageNumber => (
          <button 
            key={pageNumber} 
            onClick={() => handlePageChange(pageNumber)}
            disabled={pageNumber === currentPage} 
          >
            {pageNumber}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProfilePage;
