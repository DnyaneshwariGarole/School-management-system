import logo from './logo.svg';
import './App.css';
import Dashboard from './components/Dashboard';


function App() {
  return (
    <div className="App">
      
      <Route path="/" element={<Dashboard />} />  
      
    </div>
  );
}

export default App;
