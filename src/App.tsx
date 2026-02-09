import "./App.css";
import { Route, Routes } from "react-router-dom";
import Schedules from "./pages/Schedules";
import Order from "./pages/Order";

function App() {
  return (
    <>
      <Routes>
        <Route path="/:orderSuccessful" element={<Schedules />} />
        <Route path="/order/:rideId" element={<Order />} />
      </Routes>
    </>
  );
}

export default App;
