import { useRef } from "react";

function RestaurantForm({ onSubmit, initialData }) {
  const nameRef = useRef();
  const imageRef = useRef();
  const cuisineRef = useRef();
  const ratingRef = useRef();
  const priceRef = useRef();
  const parkingRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    const restaurant = {
      id: initialData?.id || Date.now(),
      name: nameRef.current.value,
      image: imageRef.current.value,
      cuisine: cuisineRef.current.value,
      rating: Number(ratingRef.current.value),
      price: Number(priceRef.current.value),
      parking: parkingRef.current.checked,
    };

    onSubmit(restaurant);
    e.target.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ border: "1px solid gray", padding: 10 }}
    >
      <h3>{initialData ? "Update Restaurant" : "Add Restaurant"}</h3>

      <input
        ref={nameRef}
        placeholder="Name"
        defaultValue={initialData?.name}
        required
      />
      <input
        ref={imageRef}
        placeholder="Image URL"
        defaultValue={initialData?.image}
        required
      />
      <input
        ref={cuisineRef}
        placeholder="Cuisine"
        defaultValue={initialData?.cuisine}
        required
      />
      <input
        ref={ratingRef}
        type="number"
        step="0.1"
        placeholder="Rating"
        defaultValue={initialData?.rating}
        required
      />
      <input
        ref={priceRef}
        type="number"
        placeholder="Price"
        defaultValue={initialData?.price}
        required
      />
      <label>
        Parking
        <input
          ref={parkingRef}
          type="checkbox"
          defaultChecked={initialData?.parking}
        />
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}

export default RestaurantForm;
