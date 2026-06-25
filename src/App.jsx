import { BrowserRouter, Routes, Route } from "react-router-dom";

import SignIn from "./page/SignIn";
import SignUp from "./page/SignUp";
import ForgetPassword from "./page/ForgetPassword";
import RegisterCompany from "./page/RegisterCompany";
import Finish from "./page/Finish";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/register-company" element={<RegisterCompany />} />
        <Route
          path="/registration-success"
          element={<Finish />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;