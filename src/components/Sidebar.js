
import React from "react";
import { Link } from "react-router-dom";
import newchat from "../assets/newchat.png";

function Sidebar({ onNewChat }) {

  return (
    <aside className="sidebar">

      {/* NEW SUGGESTION */}
      <Link
        to="/"
        className="new-chat"
        onClick={onNewChat}
      >
        <img src={newchat} alt="New chat" />

        <span>Want new suggestion?</span>

        <span>✚</span>
      </Link>

      {/* PREVIOUS SUGGESTIONS */}
      <Link
        to="/history"
        className="history-button"
      >
        Previous Suggestions
      </Link>

    </aside>
  );
}

export default Sidebar;
