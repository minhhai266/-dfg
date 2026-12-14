import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Employee from "./pages/Employee";
import CreateEmployee from "./pages/CreateEmployee";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Employee />} />
          <Route path="/create" element={<CreateEmployee />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
