import React from "react";
import { Route, Routes } from "react-router-dom";
import EmployeDetail from "../components/employe/EmployeDetail";
import EmployeAdding from "../components/employe/EmployeAdding";
import EmployeEditing from "../components/employe/EmployeEditing";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import CartPage from "../pages/CartPage";
import ContactPage from "../pages/ContactPage";
import EmployePage from "../pages/EmployePage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />

      <Route path="/employe" element={<EmployePage />} />
      <Route path={`/employe/view/:employeId`} element={<EmployeDetail />} />
      <Route path={"/employe/add"} element={<EmployeAdding />} />
      <Route path={`/employe/edit/:employeId`} element={<EmployeEditing />} />

      <Route path="/cart" element={<CartPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
};

export default AppRoutes;
