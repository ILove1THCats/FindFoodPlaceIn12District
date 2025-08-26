import React, { useState } from 'react';
import './App.css';
import NavigationBar from './NavigationBar';
import RestaurantList from './RestaurantList';
import Map from './Map';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };


   
  const handleSearchSubmit = async () => {
    if (searchTerm.trim() === '') {
      try {
        const response = await fetch('http://localhost:5000/api/restaurants');
        const data = await response.json();
        setSearchResults(data);
        
      } catch (error) {
        console.error('Lỗi khi lấy danh sách quán ăn:', error);
        alert('Đã xảy ra lỗi khi lấy danh sách.');
      }
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/search?q=${searchTerm}`);
      const data = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error('Lỗi khi tìm kiếm:', error);
      alert('Đã xảy ra lỗi khi tìm kiếm.');
    }
  };

  return (
    <div className="App">
      <NavigationBar />
      <header className="App-header">
        <h1>Ứng dụng tìm quán ăn</h1>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Tìm kiếm quán ăn..."
            value={searchTerm}
            onChange={handleSearchChange}
            style={{ padding: '8px', marginRight: '10px' }}
          />
          <button onClick={handleSearchSubmit} style={{ padding: '8px 16px' }}>
            Tìm kiếm
          </button>
        </div>
        {/* <Map /> */}
        <RestaurantList restaurants={searchResults} />
      </header>
    </div>
  );
}

export default App;
