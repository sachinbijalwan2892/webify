// src/components/ThreadCard.jsx
import React from "react";

const ThreadCard = ({ title, content, author }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-5 w-full max-w-xl border border-gray-200">
      <h2 className="text-2xl font-semibold text-blue-600">{title}</h2>
      <p className="text-gray-700 mt-2">{content}</p>
      <p className="text-sm text-gray-500 mt-3">By {author}</p>
    </div>
  );
};

export default ThreadCard;
