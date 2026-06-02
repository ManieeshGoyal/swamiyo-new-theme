import React, { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "@/pages/Landing";
import Thankyou from "@/pages/Thankyou";
import Policy from "@/pages/Policy";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/thankyou" element={<Thankyou />} />
          <Route
            path="/privacy-policy"
            element={<Policy slug="privacy-policy" />}
          />
          <Route
            path="/terms-conditions"
            element={<Policy slug="terms-conditions" />}
          />
          <Route
            path="/refund-policy"
            element={<Policy slug="refund-policy" />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
