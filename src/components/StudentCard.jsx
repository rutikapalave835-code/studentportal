import { useState } from "react";
import "./StudentCard.css";

function StudentCard({ name, course }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);

  function handleLike() {
    if (!liked) {
      setLikes(likes + 1);
      setLiked(true);
    } else {
      setLikes(likes - 1);
      setLiked(false);
    }
  }

  return (
    <div className="card">
      <h3>{name} — {course}</h3>
      <p>{likes} likes</p>
      <button onClick={handleLike}>
        {liked ? "♥ Liked" : "♡ Like"}
      </button>
    </div>
  );
}

export default StudentCard;