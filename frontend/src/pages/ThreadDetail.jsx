import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function ThreadDetail() {
  const { id } = useParams();
  const [thread, setThread] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchThread = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/api/threads/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setThread(data.thread);
      } catch (err) {
        console.error("Error loading thread:", err.response?.data || err.message);
        setError("Failed to load thread");
      } finally {
        setLoading(false);
      }
    };

    fetchThread(id);
  }, [id, token]);

  const handleUpvote = async () => {
    try {
      const { data } = await axios.put(
        `http://localhost:3000/api/threads/${id}/upvote`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setThread((prev) => ({
        ...prev,
        upvotes: Array(data.upvoteCount).fill("x"), // just updates count
      }));
    } catch (err) {
      console.error("Error upvoting:", err.response?.data || err.message);
      alert("Error upvoting thread");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-xl mt-10">
      <h1 className="text-3xl font-bold mb-3">{thread.title}</h1>
      <p className="text-gray-700 mb-4">{thread.content}</p>
      <p className="text-sm text-gray-500 mb-4">
        Posted by <span className="font-medium">{thread.createdBy?.name}</span>
      </p>

      <button
        onClick={handleUpvote}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        👍 Upvote ({thread.upvotes?.length || 0})
      </button>

      <div className="mt-6 border-t pt-4">
        <h2 className="text-xl font-semibold mb-2">Replies</h2>
        <p className="text-gray-500 italic">Reply system coming soon...</p>
      </div>
    </div>
  );
}
