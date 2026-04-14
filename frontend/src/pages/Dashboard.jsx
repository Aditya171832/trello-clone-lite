import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const fetchBoards = async () => {
    try {
      const res = await API.get("/boards");
      setBoards(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  const createBoard = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      await API.post("/boards", { title });
      setTitle("");
      fetchBoards();
    } catch (err) {
      alert("Failed to create board");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-primary text-textMain">

      {/* Header */}
      <div className="bg-secondary border-b border-neonBlue shadow-neon px-8 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-neonBlue tracking-wide drop-shadow-[0_0_8px_#00f5ff]">
          Trello Clone Lite ⚡
        </h1>

        <button
          onClick={logout}
          className="px-5 py-2 rounded-lg border border-neonPink text-neonPink shadow-neonPink hover:bg-neonPink hover:text-black transition font-semibold"
        >
          Logout
        </button>
      </div>

      <div className="max-w-6xl mx-auto p-10">

        {/* Create Board */}
        <div className="bg-secondary p-6 rounded-2xl shadow-neon border border-neonBlue mb-10">
          <h2 className="text-neonBlue text-xl font-semibold mb-4">
            Create New Board
          </h2>

          <form onSubmit={createBoard} className="flex gap-4">
            <input
              type="text"
              placeholder="Enter board title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-black text-neonBlue border border-neonBlue focus:outline-none focus:ring-2 focus:ring-neonPink"
            />
            <button className="px-6 py-3 border border-neonPurple text-neonPurple rounded-xl font-bold shadow-neon hover:bg-neonPurple hover:text-black transition">
              Create
            </button>
          </form>
        </div>

        {/* Boards */}
        <h2 className="text-neonPink text-2xl font-bold mb-6 drop-shadow-[0_0_6px_#ff00ff]">
          Your Boards
        </h2>

        {boards.length === 0 ? (
          <div className="text-gray-400 text-lg">
            No boards yet. Create your first mission 🚀
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {boards.map((board) => (
              <div
                key={board._id}
                onClick={() => navigate(`/board/${board._id}`)}
                className="cursor-pointer bg-secondary p-8 rounded-2xl border border-neonBlue shadow-neon hover:shadow-neonPink hover:border-neonPink hover:scale-105 transition duration-300"
              >
                <h3 className="text-neonBlue text-xl font-bold">
                  {board.title}
                </h3>
                <p className="text-gray-400 mt-3">
                  Enter board →
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
