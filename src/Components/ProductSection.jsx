import React, { useState, useRef } from "react";
import "./ProductSection.css";

const ProductSection = () => {
  // Venue data
  const venues = [
    { id: 1, name: "Conference Room", capacity: 15, price: 1500, image: "conference-room.jpg" },
    { id: 2, name: "Auditorium Hall", capacity: 200, price: 5500, image: "auditorium.jpg" },
    { id: 3, name: "Presentation Room", capacity: 50, price: 3000, image: "presentation.jpg" },
    { id: 4, name: "Large Meeting Room", capacity: 25, price: 2000, image: "large-meeting.jpg" },
    { id: 5, name: "Small Meeting Room", capacity: 8, price: 1000, image: "small-meeting.jpg" },
  ];

  // Add-ons
  const addons = [
    { id: 1, name: "Projectors", price: 200, image: "projector.jpg" },
    { id: 2, name: "Speaker", price: 65, image: "speaker.jpg" },
    { id: 3, name: "Microphones", price: 45, image: "microphone.jpg" },
    { id: 4, name: "Whiteboards", price: 35, image: "whiteboard.jpg" },
    { id: 5, name: "Signage", price: 70, image: "signage.jpg" },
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
  const [numPeople, setNumPeople] = useState(0);

  // Section references for navigation
  const venueRef = useRef(null);
  const addonRef = useRef(null);
  const mealRef = useRef(null);

  // Scroll to section
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Increment/Decrement for rooms and add-ons
  const changeQuantity = (id, list, setList, delta) => {
    setList((prev) => {
      const updated = { ...prev };
      const newQty = Math.max(0, (updated[id] || 0) + delta);
      if (newQty === 0) delete updated[id];
      else updated[id] = newQty;
      return updated;
    });
  };

  // Meal counter
  const incrementPeople = () => setNumPeople(numPeople + 1);
  const decrementPeople = () => setNumPeople((p) => Math.max(0, p - 1));

  // Meal selection toggle
  const toggleMeal = (id) => {
    setSelectedMeals((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  // Calculate totals
  const totalRooms = Object.entries(roomQuantities).reduce((sum, [id, qty]) => {
    const room = venues.find((r) => r.id === parseInt(id));
    return sum + (room ? room.price * qty : 0);
  }, 0);

  const totalAddons = Object.entries(addonQuantities).reduce((sum, [id, qty]) => {
    const addon = addons.find((a) => a.id === parseInt(id));
    return sum + (addon ? addon.price * qty : 0);
  }, 0);

  const totalMeals = selectedMeals.reduce(
    (sum, id) => sum + (meals.find((m) => m.id === id)?.price || 0) * numPeople,
    0
  );

  const grandTotal = totalRooms + totalAddons + totalMeals;

  return (
    <div className="planner-container">
      <header className="header">
        <h1>Conference Expense Planner</h1>
        <nav className="nav">
          <button onClick={() => scrollToSection(venueRef)}>Venue</button>
          <button onClick={() => scrollToSection(addonRef)}>Add-ons</button>
          <button onClick={() => scrollToSection(mealRef)}>Meals</button>
        </nav>
      </header>

      {/* VENUE SECTION */}
      <section ref={venueRef}>
        <h2 className="section-title">Venue Room Selection</h2>
        <div className="card-grid">
          {venues.map((room) => (
            <div key={room.id} className="card">
              <img src={room.image} alt={room.name} />
              <h4>{room.name}</h4>
              <p>Capacity: {room.capacity}</p>
              <p>₱{room.price}</p>
              <div className="counter">
                <button onClick={() => changeQuantity(room.id, roomQuantities, setRoomQuantities, -1)}>−</button>
                <span>{roomQuantities[room.id] || 0}</span>
                <button onClick={() => changeQuantity(room.id, roomQuantities, setRoomQuantities, 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <p className="total">Total Venue Cost: ₱{totalRooms}</p>
      </section>

      {/* ADD-ONS SECTION */}
      <section ref={addonRef}>
        <h2 className="section-title">Add-ons Selection</h2>
        <div className="card-grid">
          {addons.map((addon) => (
            <div key={addon.id} className="card">
              <img src={addon.image} alt={addon.name} />
              <h4>{addon.name}</h4>
              <p>₱{addon.price}</p>
              <div className="counter">
                <button onClick={() => changeQuantity(addon.id, addonQuantities, setAddonQuantities, -1)}>−</button>
                <span>{addonQuantities[addon.id] || 0}</span>
                <button onClick={() => changeQuantity(addon.id, addonQuantities, setAddonQuantities, 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <p className="total">Total Add-ons Cost: ₱{totalAddons}</p>
      </section>

      {/* MEALS SECTION */}
      <section ref={mealRef}>
        <h2 className="section-title">Meals Selection</h2>
        <div className="people-input">
          <label>Number of People:</label>
          <div className="counter">
            <button onClick={decrementPeople}>−</button>
            <span>{numPeople}</span>
            <button onClick={incrementPeople}>+</button>
          </div>
        </div>

        <div className="meal-list">
          {meals.map((meal) => (
            <label key={meal.id} className="meal-item">
              <input
                type="checkbox"
                checked={selectedMeals.includes(meal.id)}
                onChange={() => toggleMeal(meal.id)}
              />
              {meal.type} - ₱{meal.price}
            </label>
          ))}
        </div>

        <p className="total">Total Meal Cost: ₱{totalMeals}</p>
      </section>

      {/* GRAND TOTAL */}
     
    </div>
  );
};

export default ProductSection;
