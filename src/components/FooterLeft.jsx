import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMusic } from "@fortawesome/free-solid-svg-icons";
import "../FooterLeft.css";

const FooterLeft = ({ username, description, song }) => {
  return (
    <div className="footer-left">
      <h3>@{username}</h3>
      <p className="description">{description}</p>
      <div className="song-row">
        <FontAwesomeIcon icon={faMusic} />
        <marquee>{song}</marquee>
      </div>
    </div>
  );
};

export default FooterLeft;
