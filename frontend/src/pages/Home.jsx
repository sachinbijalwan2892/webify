import React, { useEffect, useState } from "react";
import ThreadCard from "../components/ThreadCard";
import { useNavigate } from "react-router-dom";

const Home = () => {
  let user = null;
  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }

  const [threads, setThreads] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchThreads = async () => {
      try {
        const res = await fetch("http://localhost:3000/graphql", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            query: `
              query {
                threads {
                  id
                  title
                  content
                  createdBy {
                    name
                  }
                }
              }
            `,
          }),
        });

        const data = await res.json();
        if (data.data?.threads) setThreads(data.data.threads);
      } catch (err) {
        console.error("Error fetching threads:", err);
      }
    };

    fetchThreads();
  }, [token]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 relative">
      <h1 className="text-4xl font-bold text-blue-600">
        Welcome, {user?.name || "Guest"} 👋
      </h1>
      <p className="text-gray-700 mt-2 mb-6">Here are the latest threads:</p>

     <div className="space-y-6 w-full flex flex-col items-center">
  {threads.length > 0 ? (
    threads.map((thread) => (
      <div
        key={thread.id}
        onClick={() => navigate(`/thread/${thread.id}`)}
        className="w-full max-w-2xl cursor-pointer"
      >
        <ThreadCard
          title={thread.title}
          content={thread.content}
          author={thread.createdBy?.name || "Anonymous"}
        />
      </div>
    ))
  ) : (
    <p className="text-gray-600">No threads yet.</p>
  )}
</div>


      <button
        onClick={handleLogout}
        className="mt-10 px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow-md"
      >
        Logout
      </button>

      {/* ➕ New Thread Button */}
      <button
        onClick={() => navigate("/create-thread")}
        className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg text-lg"
      >
        + New Thread
      </button>
    </div>
  );
};

export default Home;
