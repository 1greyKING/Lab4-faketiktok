import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUserGroup,
  faSquarePlus,
  faInbox,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import "../BottomNavbar.css";

const BottomNavbar = () => {
  return (
    <div className="bottom-navbar">
      <div className="nav-item active">
        <FontAwesomeIcon icon={faHouse} className="icon" />
        <span className="item-name">Home</span>
      </div>
      <div className="nav-item">
        <FontAwesomeIcon icon={faUserGroup} className="icon" />
        <span className="item-name">Friends</span>
      </div>
      <div className="nav-item">
        <FontAwesomeIcon icon={faSquarePlus} className="icon" />
        <span className="item-name">Create</span>
      </div>
      <div className="nav-item">
        <div className="inbox-wrapper">
          <FontAwesomeIcon icon={faInbox} className="icon" />
          <span className="badge">3</span>
        </div>
        <span className="item-name">Inbox</span>
      </div>
      <div className="nav-item">
        <FontAwesomeIcon icon={faUser} className="icon" />
        <span className="item-name">Profile</span>
      </div>
    </div>
  );
};

export default BottomNavbar;
