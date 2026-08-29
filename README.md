## Ex05 Image Carousel
## Date: 29.08.2026
## AIM
To create a Image Carousel using React

## ALGORITHM
## STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

## Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

## Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo: currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image: currentIndex = (currentIndex - 1 + images.length) % images.length;

## Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

## Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

PROGRAM
# App.jsx:
```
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
```
## App.css
```
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.page {
  min-height: 100vh;
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

h1 {
  color: white;
  font-size: 36px;
  margin-bottom: 30px;
}

.card {
  width: 850px;
  max-width: 95%;
  margin: auto;
  padding: 20px;
  background: white;
  border-radius: 25px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.image-area {
  position: relative;
}

.image-area img {
  width: 100%;
  height: 480px;
  object-fit: cover;
  border-radius: 18px;
}

.image-area button {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.65);
  color: white;
  font-size: 25px;
  cursor: pointer;
}

.image-area button:hover {
  transform: translateY(-50%) scale(1.1);
}

.left {
  left: 15px;
}

.right {
  right: 15px;
}

.number {
  position: absolute;
  bottom: 15px;
  right: 15px;
  padding: 8px 15px;
  border-radius: 20px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
}

h2 {
  margin: 20px 0;
}

.thumbnails {
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.thumbnails img {
  width: 90px;
  height: 60px;
  object-fit: cover;
  border-radius: 10px;
  cursor: pointer;
  opacity: 0.6;
  transition: 0.3s;
}

.thumbnails img:hover {
  opacity: 1;
  transform: scale(1.05);
}

.thumbnails .selected {
  opacity: 1;
  border: 4px solid #667eea;
}
```
## Output
<img width="1451" height="1078" alt="image" src="https://github.com/user-attachments/assets/46bc66b3-9fc8-4f41-9aea-dd7b902db73b" />
<img width="1726" height="1068" alt="image" src="https://github.com/user-attachments/assets/3b4be19b-6213-4754-80bc-6b8ce70b8443" />
<img width="1502" height="1077" alt="image" src="https://github.com/user-attachments/assets/0fc8c241-50eb-410d-a45f-934f9a5ab0fa" />
<img width="1368" height="1078" alt="image" src="https://github.com/user-attachments/assets/f2872d53-c008-4e50-ac16-7c5ac630dfde" />
<img width="1472" height="1073" alt="image" src="https://github.com/user-attachments/assets/eb4160bc-9487-4eea-816b-d066a1a07ec0" />

##  Result
The program for creating Image Carousel using React is executed successfully.
