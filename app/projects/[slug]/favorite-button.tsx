"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      type="button"
      className="button button-primary favorite-button"
      onClick={() => setIsFavorited((current) => !current)}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
