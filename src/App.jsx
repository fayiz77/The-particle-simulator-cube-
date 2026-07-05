import React from 'react';
import Cube from './components/Cube/Cube';
import Navbar from './components/UI/Navbar';
import Sidebar from './components/UI/Sidebar';
import ControlPanel from './components/UI/ControlPanel';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Sidebar />
      <ControlPanel />
      <Cube />
    </div>
  );
}
