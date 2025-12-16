import React from 'react';
import logo from './logo.svg';
import './App.css';
import Home from './component/Home';
import { BrowserRouter, Route, Routes } from 'react-router';
import CartsDetail from './component/CartDetail';

function App() {
  return (
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.tsx</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
    <div>
      <BrowserRouter basename={process.env.REACT_APP_NAME}>

        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/cartdetail" element={<CartsDetail items={[]} />} />
        </Routes>
      </BrowserRouter>
    </div>

  );
}

export default App;
