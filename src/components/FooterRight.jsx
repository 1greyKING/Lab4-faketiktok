import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faCommentDots,
  faBookmark,
  faShare,
  faUserPlus,
  faVolumeMute,
  faVolumeUp,
} from "@fortawesome/free-solid-svg-icons";
import "../FooterRight.css";

const FooterRight = ({
  profilePic,
  likes = 0,
  comments = 0,
  saves = 0,
  shares = 0,
  videoUrl,
  onToggleMute,
}) => {
  const [likeCount, setLikeCount] = useState(Number(likes) || 0);
  const [savedCount, setSavedCount] = useState(Number(saves) || 0);

  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const handleLikeClick = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleSaveClick = async () => {
    setSaved((prev) => !prev);
    setSavedCount((prev) => (saved ? prev - 1 : prev + 1));

    // Copy URL video khi bấm Save
    if (videoUrl && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(videoUrl);
        console.log("Copied to clipboard:", videoUrl);
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    }
  };

  const handleShareClick = () => {
    setShowShare(true);
  };

  const handleCloseShare = () => {
    setShowShare(false);
  };

  const handleMuteClick = () => {
    setMuted((prev) => !prev);
    if (onToggleMute) {
      onToggleMute();
    }
  };

  return (
    <>
      <div className="footer-right">
        {/* Avatar + nút follow */}
        <div className="sidebar-icon sidebar-avatar">
          <img src={profilePic} alt="avatar" className="footer-right-avatar" />
          <div className="footer-right-follow">
            <FontAwesomeIcon icon={faUserPlus} />
          </div>
        </div>

        {/* Like */}
        <div className="sidebar-icon" onClick={handleLikeClick}>
          <FontAwesomeIcon
            icon={faHeart}
            style={{ color: liked ? "red" : "white" }}
          />
          <p>{likeCount}</p>
        </div>

        {/* Comment */}
        <div className="sidebar-icon">
          <FontAwesomeIcon icon={faCommentDots} />
          <p>{comments}</p>
        </div>

        {/* Save + copy URL */}
        <div className="sidebar-icon" onClick={handleSaveClick}>
          <FontAwesomeIcon
            icon={faBookmark}
            style={{ color: saved ? "#ffd43b" : "white" }}
          />
          <p>{savedCount}</p>
        </div>

        {/* Share → popup */}
        <div className="sidebar-icon" onClick={handleShareClick}>
          <FontAwesomeIcon icon={faShare} />
          <p>{shares}</p>
        </div>

        {/* Mute / Unmute */}
        <div className="sidebar-icon" onClick={handleMuteClick}>
          <FontAwesomeIcon icon={muted ? faVolumeMute : faVolumeUp} />
        </div>
      </div>

      {/* Popup share */}
      {showShare && (
        <div className="share-overlay">
          <div className="share-box">
            <button className="share-close" onClick={handleCloseShare}>
              ✕
            </button>
            <h4>Share to</h4>
            <ul>
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Threads</li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default FooterRight;
