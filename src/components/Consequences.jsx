import React from 'react';
import { useNavigate } from 'react-router-dom';

const Consequences = () => {
  const navigate = useNavigate();

  return (
    <div className='bg-[url(/public/2.jpg)] bg-cover bg-center min-h-screen'>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white/95 rounded-2xl shadow-2xl p-8 max-w-2xl w-full mx-4 transform transition-all duration-300">
          <h1 className="text-3xl font-bold text-center text-red-600 mb-4 font-poppins">
            Warning: You can go to Jail for Taking Dowry!
          </h1>
          <p className="text-center text-gray-700 mb-8 text-sm">
            The calculator is for fun. You can face serious legal consequences.
          </p>

          
          <div className="space-y-4 mb-8">
            <div className="bg-red-100 p-4 rounded-lg ">
              <h3 className="font-bold text-red-500">IPC 304B - Dowry Death</h3>
              <p className="text-sm">7 years to life in jail if wife dies within 7 years due to dowry harassment.</p>
            </div>
            <div className="bg-red-100 p-4 rounded-lg ">
              <h3 className="font-bold text-red-500">IPC 498A - Cruelty for Dowry</h3>
              <p className="text-sm">Up to 3 years jail + fine for mental/physical torture over dowry.</p>
            </div>
            <div className="bg-red-100 p-4 rounded-lg">
              <h3 className="font-bold text-red-500">Dowry Prohibition Act, 1961</h3>
              <p className="text-sm">Giving or taking dowry = 5+ years jail + ₹15,000+ fine.</p>
            </div>
          </div>
        
         


          <div className="mt-8 text-center">
            <p className="font-semibold">Need help?</p>
            <p>Call Helpline: <a href="tel:7827170170" className="text-blue-600">7827-170-170</a></p>
          </div>
          <div className="mb-2 mt-2 text-center">
            <a
              href="https://indiankanoon.org/doc/1763444/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-block text-center bg-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md"
            >
              Read more...(Must read)
            </a>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="mt-2 w-full bg-purple-600 text-white py-2 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            Back to Calculator
          </button>

        </div>
      </div>
    </div>
  );
};

export default Consequences;