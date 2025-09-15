import React, { useState, useEffect } from 'react';

export default function SafetyScorePanel() {
  const [score, setScore] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch safety score
    const timer = setTimeout(() => {
      setScore(78); // Example score
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-500';
    if (score >= 40) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreLabel = (score) => {
    if (score >= 70) return 'Good Safety';
    if (score >= 40) return 'Moderate Safety';
    return 'Poor Safety';
  };

  const circumference = 2 * Math.PI * 40;
  const progress = ((100 - score) / 100) * circumference;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 h-full">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Safety Score</h2>
      
      {/* Circular Progress Chart */}
      <div className="flex flex-col items-center justify-center mb-6">
        <div className="relative w-40 h-40">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="none"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={progress}
              strokeLinecap="round"
              className={`${getScoreColor(score)} transition-all duration-1000 ease-in-out`}
            />
          </svg>
          
          {/* Score display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {isLoading ? (
              <div className="animate-pulse">
                <div className="h-4 w-16 bg-gray-200 rounded"></div>
              </div>
            ) : (
              <>
                <span className={`text-4xl font-bold ${getScoreColor(score)}`}>
                  {score}
                </span>
                <span className="text-sm text-gray-500">out of 100</span>
              </>
            )}
          </div>
        </div>
        
        {!isLoading && (
          <p className={`mt-4 text-lg font-medium ${getScoreColor(score)}`}>
            {getScoreLabel(score)}
          </p>
        )}
      </div>

      {/* Monitoring Tabs */}
      <div className="space-y-3 mt-6">
        {['Late Night Monitoring', 'Anomaly Detection', 'SOS Activity', 'Tourist Anomalies'].map((tab, index) => (
          <div 
            key={index}
            className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors flex items-center justify-between"
          >
            <span className="text-sm font-medium text-gray-700">{tab}</span>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
          </div>
        ))}
      </div>
      
      {/* Last Updated */}
      <div className="mt-6 text-xs text-gray-400 text-center">
        Updated {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
}
  