import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ImageUpload = () => {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [limit, setLimit] = useState(5);

  // Fetching data from the backend
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get('/api/items', {
          params: {
            page,
            limit,
            search,
          },
        });

        setItems(response.data.items);
        setTotalItems(response.data.totalItems);
      } catch (error) {
        console.error('Error fetching items:', error);
      }
    };

    fetchItems();
  }, [page, search, limit]);

  // Handle search bar input
  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);  // Reset to the first page when a search is initiated
  };

  // Handle pagination
  const totalPages = Math.ceil(totalItems / limit);

  const handlePagination = (pageNumber) => {
    setPage(pageNumber);
  };

  return (
    <div>
      <h2>Image Upload and Pagination with Search</h2>

      {/* Search Bar */}
      <input
        type="text"
        value={search}
        onChange={handleSearch}
        placeholder="Search items"
      />

      <div className="items-list">
        {/* Render Items */}
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item._id} className="item">
              <p>{item.name}</p>
              {/* Render other item details if needed */}
            </div>
          ))
        ) : (
          <p>No items found</p>
        )}
      </div>

      {/* Pagination */}
      <div className="pagination">
        {page > 1 && (
          <button onClick={() => handlePagination(page - 1)}>Prev</button>
        )}

        <span>Page {page} of {totalPages}</span>

        {page < totalPages && (
          <button onClick={() => handlePagination(page + 1)}>Next</button>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;
