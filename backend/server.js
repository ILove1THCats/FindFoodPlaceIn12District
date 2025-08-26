const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

app.use(cors()); // Cho phép frontend truy cập API

// Giả lập dữ liệu quán ăn
const restaurants = [
  { id: 1, name: 'Phở Thìn', type: 'Phở', location: 'Quận 12', rating: 4.5 },
  { id: 2, name: 'Bún chả Hương Liên', type: 'Bún chả', location: 'Quận 12', rating: 4.8 },
  { id: 3, name: 'Bún riêu cua', type: 'Bún', location: 'Quận 12', rating: 4.2 },
  { id: 4, name: 'Cơm tấm Sài Gòn', type: 'Cơm tấm', location: 'Quận 12', rating: 4.6 }
];

app.get('/api/restaurants', (req, res) => {
  res.json(restaurants);
});

app.get('/api/search', (req, res) => {
  const searchTerm = req.query.q;
  console.log(`Đã nhận yêu cầu tìm kiếm: ${searchTerm}`);

  const results = restaurants.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );
  res.json(results)
});

app.get('api/map', (req, res) => {
  
})

app.listen(port, () => {
  console.log(`Backend đang chạy trên http://localhost:${port}`);
})