import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import AdminChat from "./pages/AdminChat";
import Glxavor from "./glxavor";
import Biznes from "./pages/biznes";
import FloatingContact from "./components/FloatingContact";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Glxavor />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-chat" element={<AdminChat />} />
          <Route path="/biznes" element={<Biznes />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <FloatingContact />
      </div>
    </BrowserRouter>
  );
}

export default App;