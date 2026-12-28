import { BrowserRouter, Routes, Route } from "react-router-dom";
import Mainlayout from "./layouts/Mainlayout";
import Home from "./pages/Home";
import Videos from "./pages/Explore/videos";
import Profile from "./pages/Profile";
import Explorelayout from "./layouts/Explorelayout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route  path= "/"element={<Mainlayout />}>
          <Route index  element={<Home />} />
          <Route path="Explore" element={<Explorelayout />} >
              <Route index element={<Videos/>}/>
          </Route>
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}