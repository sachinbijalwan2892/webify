import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import CreateThread from "./pages/CreateThread";
import PrivateRoute from "./router/PrivateRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/home"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />
      <Route
        path="/create-thread"
        element={
          <PrivateRoute>
            <CreateThread />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
