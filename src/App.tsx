import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { GithubUser } from "./components/GithubUser";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/users/SimoneCatalani">Vai a SimoneCatalani</Link>
      </nav>

      <Routes>
        <Route path="/users/:username" element={<GithubUser />} />
      </Routes>
    </BrowserRouter>
  );
}
