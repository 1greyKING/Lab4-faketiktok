import React, { useEffect, useRef, useState } from "react";
import FooterLeft from "./FooterLeft";
import FooterRight from "./FooterRight";
import "../VideoCard.css";

const VideoCard = (props) => {
  const {
    url,
    username,
    description,
    song,
    likes,
    comments,
    saves,
    shares,
    profilePic,
    isActive,
  } = props;

  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // Tự play/pause theo currentIndex (video đang active)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isActive) {
      video.play().catch(() => {});
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }, [isActive]);

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      video.play().catch(() => {});
      setPlaying(true);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
  };

  return (
    <div className="video-card">
      <video
        ref={videoRef}
        className="video-player"
        loop
        onClick={handleVideoClick}
        muted
      >
        <source src={url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <FooterLeft username={username} description={description} song={song} />
      <FooterRight
        profilePic={profilePic}
        likes={likes}
        comments={comments}
        saves={saves}
        shares={shares}
        videoUrl={url}
        onToggleMute={handleToggleMute}
      />
    </div>
  );
};

export default VideoCard;
