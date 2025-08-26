import React from 'react';

function RestaurantList({ restaurants }) {
  if (restaurants.length === 0) {
    return <p>Không có kết quả nào. Hãy thử tìm kiếm!</p>;
  }

  return (
    <div style={{ textAlign: 'left', marginTop: '20px' }}>
      {restaurants.map(item => (
        <div key={item.id} style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
          <h2>{item.name} ({item.type})</h2>
          <p>Địa điểm: {item.location}</p>
          <p>Đánh giá: {item.rating} / 5</p>
        </div>
      ))}
    </div>
  );
}

export default RestaurantList;