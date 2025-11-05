import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import ClientFormPage from "./pages/ClientsFormPage";
// import Footer from "./components/Footer";
import Header from "./components/Header";
import ClientsPage from "./pages/ClientsPage";
import ContoAccountsPage from "./pages/ContoAccountsPage";
import AddContoFormPage from "./pages/AddContoAccountPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/clientform" element={<ClientFormPage />} />
        <Route path="/conto-accounts" element={<ContoAccountsPage />} />
        <Route path="/add-conto-account" element={<AddContoFormPage />} />
      </Routes>
      {/* <Footer /> */}
    </>
  );
}

export default App;
