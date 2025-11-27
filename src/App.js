import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import "./TopNavbar.css";
import "./BottomNavbar.css";
import "./FooterLeft.css";
import "./FooterRight.css";
import "./VideoCard.css";
import TopNavbar from "./components/TopNavbar";
import BottomNavbar from "./components/BottomNavbar";
import VideoCard from "./components/VideoCard";
import UploadInfo from "./components/UploadInfo";

// TODO: đổi đường dẫn url cho đúng thư mục video của repo faketiktok
const allVideos = [
  {
    url: "/videos/video1.mp4",
    profilePic: "https://i.pravatar.cc/150?img=32",
    username: "csjackie",
    description: "POV: Coding all night #coding #night",
    song: "Original sound - csjackie",
    likes: 430,
    comments: 50,
    saves: 13,
    shares: 8,
  },
  {
    url: "/videos/video2.mp4",
    profilePic: "https://i.pravatar.cc/150?img=12",
    username: "dailydotdev",
    description: "Top 3 dev tools you must know #dev #tools",
    song: "Original sound - dailydotdev",
    likes: 13400,
    comments: 210,
    saves: 520,
    shares: 120,
  },
  {
    url: "/videos/video3.mp4",
    profilePic: "https://i.pravatar.cc/150?img=45",
    username: "traveler",
    description: "Sunset in Da Nang #travel #vietnam",
    song: "Original sound - traveler",
    likes: 9800,
    comments: 89,
    saves: 340,
    shares: 40,
  },
];

const App = () => {
  const [videos, setVideos] = useState(allVideos);
  const [currentIndex, setCurrentIndex] = useState(0);
  const wrapperRefs = useRef([]);

  const scrollToIndex = (index) => {
    if (index < 0 || index >= videos.length) return;
    setCurrentIndex(index);
    const el = wrapperRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Kéo chuột lên/xuống để chuyển video
  const handleWheel = (e) => {
    if (e.deltaY > 0) {
      scrollToIndex(currentIndex + 1);
    } else if (e.deltaY < 0) {
      scrollToIndex(currentIndex - 1);
    }
  };

  // Nhấn phím mũi tên để chuyển video
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        scrollToIndex(currentIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        scrollToIndex(currentIndex - 1);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [currentIndex, videos.length]);

  // Search hashtag
  const handleSearch = (keyword) => {
    const trimmed = keyword.trim();
    if (!trimmed) {
      setVideos(allVideos);
      setCurrentIndex(0);
      return;
    }
    const lower = trimmed.toLowerCase();
    const filtered = allVideos.filter((v) =>
      v.description.toLowerCase().includes(lower)
    );
    setVideos(filtered);
    setCurrentIndex(0);
    if (filtered.length > 0) {
      setTimeout(() => scrollToIndex(0), 0);
    }
  };

  return (
    <div className="app" onWheel={handleWheel}>
      <TopNavbar onSearch={handleSearch} />
      <div className="app-main">
        <div className="videos">
          {videos.map((video, index) => (
            <div
              key={index}
              className="video-card-wrapper"
              ref={(el) => (wrapperRefs.current[index] = el)}
            >
              <VideoCard {...video} isActive={index === currentIndex} />
            </div>
          ))}
        </div>
        <UploadInfo video={videos[currentIndex]} />
      </div>
      <BottomNavbar />
    </div>
  );
};

export default App;
