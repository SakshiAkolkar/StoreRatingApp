import React from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
}
from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import StoreList from "./pages/StoreList";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Navigate
              to="/stores"
            />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/stores"
          element={<StoreList />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;