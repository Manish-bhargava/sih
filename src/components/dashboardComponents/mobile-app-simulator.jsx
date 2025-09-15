import React, { useState } from 'react';

export default function MobileAppSimulator() {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [selectedPaths, setSelectedPaths] = useState({
    normal: false,
    anomalous: false,
    selected: false
  });

  const togglePath = (path) => {
    setSelectedPaths(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const toggleMonitoring = () => {
    setIsMonitoring(!isMonitoring);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 h-full flex flex-col">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Mobile App Simulator</h2>
      
      <div className="flex-1 space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Select Tourist Paths</h3>
          
          <div className="space-y-4">
            {[
              { id: 'normal', label: 'Normal Paths' },
              { id: 'anomalous', label: 'Anomalous Paths' },
              { id: 'selected', label: 'Selected Paths' }
            ].map((path) => (
              <div key={path.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-700">{path.label}</h4>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    selectedPaths[path.id] ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {selectedPaths[path.id] ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div 
                  onClick={() => togglePath(path.id)}
                  className={`h-3 rounded-full overflow-hidden cursor-pointer transition-colors ${
                    selectedPaths[path.id] ? 'bg-blue-100' : 'bg-gray-100'
                  }`}
                >
                  <div 
                    className={`h-full ${
                      path.id === 'normal' ? 'bg-green-500' : 
                      path.id === 'anomalous' ? 'bg-red-500' : 'bg-blue-500'
                    }`} 
                    style={{ width: selectedPaths[path.id] ? '100%' : '30%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <button 
            onClick={toggleMonitoring}
            className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${
              isMonitoring 
                ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isMonitoring ? 'STOP MONITORING' : 'START MONITORING'}
          </button>
          
          {isMonitoring && (
            <div className="mt-3 text-center">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                <span className="w-2 h-2 mr-2 rounded-full bg-green-500 animate-pulse"></span>
                Live Monitoring Active
              </div>
            </div>
          )}
        </div>

        <div className="mt-auto">
          <div className="bg-gray-900 text-white p-4 rounded-xl mb-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-lg font-medium">SOS Controls</h4>
              <div className="flex space-x-1">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
              </div>
            </div>
            <p className="text-gray-300 text-sm">Emergency response system</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <button 
              className="py-3 px-4 rounded-lg font-medium bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Resolve</span>
            </button>
            <button 
              className="py-3 px-4 rounded-lg font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              <span>Generate Alert</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
  