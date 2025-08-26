import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Sửa lỗi icon marker mặc định của Leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//     iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
//     iconUrl: require('leaflet/dist/images/marker-icon.png'),
//     shadowUrl: require('leaflet/dist/images/marker-shadow.png')
// });

// Thêm prop 'restaurants' vào component Map
function Map({ restaurants }) {
  // Tọa độ mặc định: Đà Nẵng
//   const position = [16.0544, 108.2022]; 

//   return (
//     <MapContainer center={position} zoom={13} style={{ height: '500px', width: '100%' }}>
//       <TileLayer
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
//       />
      
//       {/* Lặp qua danh sách nhà hàng và tạo Marker cho từng cái */}
//       {restaurants.map(restaurant => (
//         <Marker key={restaurant.id} position={[restaurant.lat, restaurant.lng]}>
//           <Popup>
//             <b>{restaurant.name}</b><br />
//             {restaurant.location}
//           </Popup>
//         </Marker>
//       ))}
//     </MapContainer>
//   );

    const position = [51.505, -0.09]; // London

    return (
        <div style={{ height: '500px' }}>
        <MapContainer center={position} zoom={13}>
            <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
            <Popup>A simple marker!</Popup>
            </Marker>
        </MapContainer>
        </div>
    );

}

export default Map;