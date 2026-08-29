import React, { useState } from "react";
import images from "./images";
import "./style.css";

function Gallery() {
  const [search, setSearch] = useState("");

  const filteredImages = images.filter((image) =>
    image.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="gallery-container">

      <h1>Dynamic Image Gallery</h1>

      <input
        type="text"
        placeholder="Search images..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}/>

      <div className="gallery">

        {filteredImages.map((image) => (
          <div className="card" key={image.id}>

            <img
              src={image.url}
              alt={image.title} />

            <h2>{image.title}</h2>

            <p>{image.category}</p>

          </div>
        ))}

      </div>

      {filteredImages.length === 0 && (
        <p className="no-result">
          No images found
        </p>
      )}

    </div>
  );
}

export default Gallery;