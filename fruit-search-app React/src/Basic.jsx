import { useEffect, useMemo, useState } from "react";

import "./Basic.css";

import React from "react";

export const Basic = () => {
  const [newFruits, setNewFruits] = useState("");

  const fruits = [
    "🍎 Apple",
    "🍌 Banana",
    "🍊 Orange",
    "🍋 Lemon",
    "🍉 Watermelon",
    "🍇 Grapes",
    "🍓 Strawberry",
    "🫐 Blueberry",
    "🍍 Pineapple",
    "🥭 Mango",
    "🍑 Peach",
    "🍒 Cherry",
    "🥝 Kiwi",
    "🍐 Pear",
    "🍏 Green Apple",
    "🥥 Coconut",
    "🍈 Melon",
    "🍉 Watermelon",
    "🫒 Olive",
    "🍅 Tomato",
    "🥑 Avocado",
    "🧃 Passion Fruit",
    "🍊 Tangerine",
    "🍋‍🟩 Lime",
    "🍑 Nectarine",
    "🍇 Blackcurrant",
    "🫐 Blackberry",
    "🍓 Raspberry",
    "🥭 Papaya",
    "🍈 Cantaloupe",
  ];

  const handleChange = (e) => {
    setNewFruits(e.target.value);
  };

  const changingFruits = useMemo(() => {
    return fruits.filter((item) =>
      item.toLowerCase().includes(newFruits.toLowerCase()),
    );
  }, [newFruits]);

  return (
    <>
      <h1>🍓 Find Your Favorite Fruit</h1>

      <input
        type="text"
        placeholder="🔍 Search for a fruit..."
        onChange={handleChange}
        value={newFruits}
      />

      <ul>
        {changingFruits.map((item) => (
          <li>{item}</li>
        ))}
      </ul>
    </>
  );
};
