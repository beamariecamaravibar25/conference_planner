import React, { useState } from "react";
import "./ProductSection.css";


const ProductSection = () => {
  // Venue data
  const venues = [
    { id: 1, name: "Conference Room", capacity: 15, price: 1500, image: "/images/ConferenceRoom.jpg" },
    { id: 2, name: "Auditorium Hall", capacity: 200, price: 5500, image: "/images/auditorium.jpg" },
    { id: 3, name: "Presentation Room", capacity: 50, price: 3000, image: "/images/presentation.jpg" },
    { id: 4, name: "Large Meeting Room", capacity: 25, price: 2000, image: "/images/large-meeting.jpg" },
    { id: 5, name: "Small Meeting Room", capacity: 8, price: 1000, image: "/images/small-meeting.jpg" },
  ];

  // Add-ons
  const addons = [
    { id: 1, name: "Projectors", price: 200, image: "/images/projector.jpg" },
    { id: 2, name: "Speaker", price: 65, image: "/images/speaker.jpg" },
    { id: 3, name: "Microphones", price: 45, image: "/images/microphone.jpg" },
    { id: 4, name: "Whiteboards", price: 35, image: "/images/whiteboard.jpg" },
    { id: 5, name: "Signage", price: 70, image: "/images/signage.jpg" },
  ];

  // Meals
  const meals = [
    { id: 1, type: "Breakfast", price: 85 },
    { id: 2, type: "High Tea", price: 100 },
    { id: 3, type: "Lunch", price: 120 },
    { id: 4, type: "Dinner", price: 150 },
  ];

  // States
  const [roomQuantities, setRoomQuantities] = useState({});
  const [addonQuantities, setAddonQuantities] = useState({});
  const [selectedMeals, setSelectedMeals] = useState([]);
  const [numPeople, setNumPeople] = useState(1);

  // Handle quantity changes for venues/add-ons
  const increment = (id, setFunc, state) => {
    setFunc({ ...state, [id]: (state[id] || 0) + 1 });
  };

  const decrement = (id, setFunc, state) => {
    if ((state[id] || 0) > 0) {
      setFunc({ ...state, [id]: state[id] - 1 });
    }
  };

  // Handle meal checkbox toggle
  const toggleMeal = (id) => {
    if (selectedMeals.includes(id))
      setSelectedMeals(selectedMeals.filter((m) => m !== id));
    else setSelectedMeals([...selectedMeals, id]);
  };

  // Totals
  const totalRooms = Object.entries(roomQuantities).reduce(
    (sum, [id, qty]) => sum + venues.find((r) => r.id === Number(id)).price * qty,
    0
  );

  const totalAddons = Object.entries(addonQuantities).reduce(
    (sum, [id, qty]) => sum + addons.find((a) => a.id === Number(id)).price * qty,
    0
  );

  const totalMeals = selectedMeals.reduce(
    (sum, id) => sum + meals.find((m) => m.id === id).price * numPeople,
    0
  );

  const grandTotal = totalRooms + totalAddons + totalMeals;

  return (
    <div className="planner-container">
      <header className="header">
        <h1>Conference Expense Planner</h1>
        <nav className="nav">
          <span>Venue</span>
          <span>Add-ons</span>
          <span>Meals</span>
        </nav>
      </header>

      {/* Venue Section */}
      <section>
        <h2 className="section-title">Venue Room Selection</h2>
        <div className="card-grid">
          {venues.map((room) => (
            <div key={room.id} className="card">
              <img src={room.image} alt={room.name} />
              <h4>{room.name}</h4>
              <p>Capacity: {room.capacity}</p>
              <p>${room.price}</p>

              <div className="counter">
                <button onClick={() => decrement(room.id, setRoomQuantities, roomQuantities)}>−</button>
                <span>{roomQuantities[room.id] || 0}</span>
                <button onClick={() => increment(room.id, setRoomQuantities, roomQuantities)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <p className="total">Total Cost: ${totalRooms}</p>
      </section>

      {/* Add-ons Section */}
      <section>
        <h2 className="section-title">Add-ons Selection</h2>
        <div className="card-grid">
          {addons.map((addon) => (
            <div key={addon.id} className="card">
              <img src={addon.image} alt={addon.name} />
              <h4>{addon.name}</h4>
              <p>${addon.price}</p>

              <div className="counter">
                <button onClick={() => decrement(addon.id, setAddonQuantities, addonQuantities)}>−</button>
                <span>{addonQuantities[addon.id] || 0}</span>
                <button onClick={() => increment(addon.id, setAddonQuantities, addonQuantities)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <p className="total">Total Cost: ${totalAddons}</p>
      </section>

      {/* Meals Section */}
      <section>
        <h2 className="section-title">Meals Selection</h2>
        <div className="people-input">
          <label>Number of People:</label>
          <input
            type="number"
            min="1"
            value={numPeople}
            onChange={(e) => setNumPeople(Number(e.target.value))}
          />
        </div>

        <div className="meal-list">
          {meals.map((meal) => (
            <label key={meal.id} className="meal-item">
              <input
                type="checkbox"
                checked={selectedMeals.includes(meal.id)}
                onChange={() => toggleMeal(meal.id)}
              />
              {meal.type} - ${meal.price}
            </label>
          ))}
        </div>

        <p className="total">Total Cost: ${totalMeals}</p>
      </section>

      {/* Grand Total */}
      <footer className="footer">
        <h2>Grand Total: ${grandTotal}</h2>
      </footer>
    </div>
  );
};

export default ProductSection;
