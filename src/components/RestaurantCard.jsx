function RestaurantCard({ restaurant, isAdmin, onDelete }) {
  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
      <h3>{restaurant.name}</h3>
      <p>Cuisine: {restaurant.cuisine}</p>
      <p>Rating: {restaurant.rating}</p>
      <p>Price: ₹{restaurant.price}</p>
      <p>Parking: {restaurant.parking ? "Yes" : "No"}</p>

      {isAdmin && (
        <button onClick={() => onDelete(restaurant.id)}>Delete</button>
      )}
    </div>
  );
}

export default RestaurantCard;
