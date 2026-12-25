import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage/HomePage";
import HabitsPage from "./pages/HabitsPage/HabitsPage";
import StatsPage from "./pages/StatsPage/StatsPage";
import { HabitsProvider, useHabits } from "./context/HabitsContext";

const StatsPageWithData: React.FC = () => {
  const { habits } = useHabits();

  return <StatsPage habits={habits} />;
};

const App: React.FC = () => {
  return (
    <HabitsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/habits" element={<HabitsPage />} />
          <Route path="/stats" element={<StatsPageWithData />} />
        </Routes>
      </BrowserRouter>
    </HabitsProvider>
  );
};

export default App;
