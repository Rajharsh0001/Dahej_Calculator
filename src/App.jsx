import React from 'react';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DahejForm from './components/DahejForm';
import Consequences from './components/Consequences';

function App() {

  const [showDisclaimer, setShowDisclaimer] = useState(false);
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <div className="bg-[url(/public/2.jpg)] bg-cover bg-center">
              <div className="min-h-screen flex items-center justify-center p-4 bg-cover bg-fixed bg-center bg-image">
                <div className="bg-white/90 rounded-2xl shadow-2xl p-8 max-w-lg w-full transform transition-all duration-300">
                  <h1 className="text-4xl font-bold text-center text-[#ef5ce6] mb-6 font-poppins">
                    Dahej Calculator
                  </h1>
        
      
                  <p className="text-center text-black-600 mb-8 font-poppins">
                    Enter your details to estimate the Dahej amount...
                    <br />
                    (just for fun)
                  </p>
                  <div className="relative">
                    <button type="button"
                    onMouseEnter={() => setShowDisclaimer(true)}
                    onMouseLeave={() => setShowDisclaimer(false)}
                    onClick={() => setShowDisclaimer(!showDisclaimer)}
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white flex items-center justify-center text-lg font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    aria-label="Disclaimer"> i </button>
                    
                    
                    {showDisclaimer && (
                      <div className="absolute right-0 top-14 w-80 bg-black text-white text-xs p-4 rounded-lg shadow-2xl z-50 border border-gray-700 animate-fadeIn">
                        <p className="font-bold text-red-500 mb-1">Disclaimer</p>
                        <p className="disclaimer">
                          Taking or giving dowry is a serious crime under Indian law. This calculator is for pure fun only. 
                          We do not support dowry in any form.
                          <br /><br />
                          Do not take this seriously.
                          Must click the button below to learn real consequences.
                          </p>
                          <div className="absolute top-[-8px] right-4 w-3 h-3 bg-black transform rotate-45 border-l border-t border-gray-700"></div>
                          </div>
                        )}
                      </div>
                    <DahejForm />
                  </div>
                </div>             
            </div>
          }
        />

        <Route path="/consequences" element={<Consequences />} />
      </Routes>
    </Router>
  );
}

export default App;