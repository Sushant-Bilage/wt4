import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Movies from "./Movies";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/movies" element={<Movies />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;