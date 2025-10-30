import React from "react";
import { useNavigate } from "react-router-dom";

const ThreadCard = ({ id, title, content, author }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/threads/${id}`); // ✅ FIXED route
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white shadow-md rounded-lg p-5 w-full max-w-xl border border-gray-200 cursor-pointer hover:shadow-lg transition"
    >
      <h2 className="text-2xl font-semibold text-blue-600">{title}</h2>
      <p className="text-gray-700 mt-2 line-clamp-3">{content}</p>
      <p className="text-sm text-gray-500 mt-3">By {author}</p>
    </div>
  );
};

export default ThreadCard;
