import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import RegisterPage from "./components/RegisterPage";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import Workout from "./components/Workout";
import SelectWorkout from "./components/SelectWorkout";
import BMICalculator from "./components/BMICalculator";
import Timer from "./components/Timer";
import DietChart from "./components/DietChart";
import About from "./components/About";
import Products from "./components/Products";
import Footer from "./components//Footer";
function App() {
  return (
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<LoginPage/>}/>
      <Route path="/register" element={<RegisterPage/>}/>
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="workout" element={<Workout/>} />
          <Route path="selectWorkout" element={<SelectWorkout/>} />
          <Route path="bmi" element={<BMICalculator />} />
          <Route path="timer" element={<Timer />} />
          <Route path="product" element={<Products/>}/>
          <Route path="dietChart" element={<DietChart/>}/>
          <Route path="about" element={<About/>}/>
        </Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;