import type { JSX } from 'react';
import './App.css';
import { DashboardPage } from './pages/dashboard/DashboardPage';

function App(): JSX.Element {
  return (
    <main className="app">
      <DashboardPage />
    </main>
  );
}

export default App;
