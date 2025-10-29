// src/pages/CreateThread.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateThread = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          query: `
            mutation {
              createThread(title: "${title}", content: "${content}") {
                id
                title
                content
              }
            }
          `,
        }),
      });

      const data = await res.json();
      if (data.data?.createThread) {
        navigate("/home");
      } else {
        alert("Failed to create thread");
        console.error(data.errors);
      }
    } catch (err) {
      console.error("Error creating thread:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Create New Thread</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-lg border border-gray-200"
      >
        <label className="block mb-3">
          <span className="text-gray-700 font-medium">Title</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
          />
        </label>

        <label className="block mb-3">
          <span className="text-gray-700 font-medium">Content</span>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows="4"
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:ring focus:ring-blue-300 focus:outline-none"
          ></textarea>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md mt-4 hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Posting..." : "Create Thread"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/home")}
          className="w-full bg-gray-300 text-gray-700 py-2 rounded-md mt-3 hover:bg-gray-400"
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default CreateThread;
