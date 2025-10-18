import type { JSX } from 'react';
import './App.css';
import { Dashboard } from './components/Dashboard';

function App(): JSX.Element {
  return (
    <main className="app">
      <Dashboard />
    </main>
  );
}

export default App;
