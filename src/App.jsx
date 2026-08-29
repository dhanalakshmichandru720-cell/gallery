import { useState } from "react";
import "./App.css";

function App() {
  const photos = [
    {
      url: "https://picsum.photos/id/1043/800/500",
      title: "Mountain Escape"
    },
    {
      url: "https://picsum.photos/id/1016/800/500",
      title: "Beautiful Landscape"
    },
    {
      url: "https://picsum.photos/id/1018/800/500",
      title: "Nature View"
    },
    {
      url: "https://picsum.photos/id/1025/800/500",
      title: "Cute Companion"
    },
    {
      url: "https://picsum.photos/id/1039/800/500",
      title: "Peaceful Place"
    }
  ];

  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((index + 1) % photos.length);
  };

  const previous = () => {
    setIndex((index - 1 + photos.length) % photos.length);
  };

  return (
    <div className="page">

      <h1>✨ My Photo Gallery</h1>

      <div className="card">

        <div className="image-area">
          <img
            src={photos[index].url}
            alt={photos[index].title}
          />

          <button className="left" onClick={previous}>
            ←
          </button>

          <button className="right" onClick={next}>
            →
          </button>

          <div className="number">
            {index + 1} / {photos.length}
          </div>
        </div>

        <h2>{photos[index].title}</h2>

        <div className="thumbnails">
          {photos.map((photo, i) => (
            <img
              key={i}
              src={photo.url}
              alt="thumbnail"
              className={i === index ? "selected" : ""}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

export default App;