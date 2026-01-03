const KEY = "restaurants";

export const seedData = () => {
  if (!localStorage.getItem(KEY)) {
    localStorage.setItem(
      KEY,
      JSON.stringify([
        {
          id: 1,
          name: "Meghana Foods",
          cuisine: "South Indian",
          rating: 4.5,
          price: 300,
          parking: true,
          image: "https://via.placeholder.com/200",
        },
      ])
    );
  }
};

export const getRestaurants = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};
