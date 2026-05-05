import DataComponent from './components/DataComponent';
import ErrorComponent from './components/ErrorComponent';
import LoadingComponent from './components/LoadingComponent';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="components-container">
        <DataComponent />
        <ErrorComponent />
        <LoadingComponent />
      </div>
    </div>
  );
}

export default App;