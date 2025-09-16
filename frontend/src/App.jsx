import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { restoreSession } from "./redux/authSlice";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Friends from "./pages/Friends";
import CreatePost from "./pages/CreatePost";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";

export default function App() {
  const dispatch = useDispatch();
  useEffect(() => dispatch(restoreSession()), [dispatch]);

  const { user } = useSelector((s) => s.auth);

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" /> : <Navigate to="/login" />} />
      <Route path="/login" element={user ? <Navigate to="/home" /> : <Login />} />
      <Route path="/signup" element={user ? <Navigate to="/home" /> : <Signup />} />
      <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
      <Route path="/friends" element={user ? <Friends /> : <Navigate to="/login" />} />
      <Route path="/create" element={user ? <CreatePost /> : <Navigate to="/login" />} />
      <Route path="/feed" element={user ? <Feed /> : <Navigate to="/login" />} />
      <Route path="/messages" element={user ? <Messages /> : <Navigate to="/login" />} />
    </Routes>
  );
}
