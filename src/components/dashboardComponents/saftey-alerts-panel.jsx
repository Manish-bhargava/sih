import React, { useState, useEffect } from 'react';
import { Bell, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

const AlertItem = ({ type, title, time, message, isNew = false }) => {
  const [isDismissed, setIsDismissed] = useState(false);
  
  const alertIcons = {
    critical: <AlertTriangle className="h-5 w-5 text-red-500" />,
    warning: <AlertCircle className="h-5 w-5 text-yellow-500" />,
    info: <Info className="h-5 w-5 text-blue-500" />
  };

  const alertStyles = {
    critical: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200'
  };

  if (isDismissed) return null;

  return (
    <div className={`p-4 rounded-lg border ${alertStyles[type]} mb-3 relative transition-all duration-200 hover:shadow-sm`}>
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-3 mt-0.5">
          {alertIcons[type]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h4 className="font-medium text-gray-900">{title}</h4>
            <span className="text-xs text-gray-500 ml-2 whitespace-nowrap">{time}</span>
          </div>
          <p className="mt-1 text-sm text-gray-600">{message}</p>
        </div>
        <button 
          onClick={() => setIsDismissed(true)}
          className="ml-2 text-gray-400 hover:text-gray-500"
          aria-label="Dismiss alert"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      {isNew && (
        <div className="absolute -top-1 -right-1">
          <span className="flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        </div>
      )}
    </div>
  );
};

export default function SafetyAlertsPanel() {
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    // Simulate API call to fetch alerts
    const timer = setTimeout(() => {
      setAlerts([
        {
          id: 1,
          type: 'critical',
          title: 'SOS Alert Triggered',
          time: '2 min ago',
          message: 'Emergency SOS signal received from user ID: T-4567',
          isNew: true
        },
        {
          id: 2,
          type: 'warning',
          title: 'Unusual Activity Detected',
          time: '15 min ago',
          message: 'Unusual movement pattern detected in Zone 3',
          isNew: true
        },
        {
          id: 3,
          type: 'info',
          title: 'System Update',
          time: '1 hour ago',
          message: 'Safety monitoring system updated to v2.3.1',
          isNew: false
        },
        {
          id: 4,
          type: 'warning',
          title: 'Low Battery',
          time: '3 hours ago',
          message: 'Battery level below 20% for device ID: D-7890',
          isNew: false
        }
      ]);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredAlerts = activeFilter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === activeFilter);

  const getAlertCount = (type) => {
    if (type === 'all') return alerts.length;
    return alerts.filter(alert => alert.type === type).length;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Safety Alerts</h2>
        <div className="flex items-center text-sm text-gray-500">
          <Bell className="h-5 w-5 text-gray-400 mr-1" />
          <span>{alerts.filter(alert => alert.isNew).length} New</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
        {[
          { id: 'all', label: 'All', color: 'bg-gray-200' },
          { id: 'critical', label: 'Critical', color: 'bg-red-100 text-red-800' },
          { id: 'warning', label: 'Warnings', color: 'bg-yellow-100 text-yellow-800' },
          { id: 'info', label: 'Info', color: 'bg-blue-100 text-blue-800' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              activeFilter === tab.id 
                ? `${tab.color} ${tab.id === 'all' ? 'bg-gray-800 text-white' : ''}`
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label}
            <span className="ml-1.5 px-1.5 py-0.5 rounded-full text-xs font-medium bg-white/30">
              {getAlertCount(tab.id)}
            </span>
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                <div className="h-3 bg-gray-100 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : filteredAlerts.length > 0 ? (
          <div className="space-y-3">
            {filteredAlerts.map((alert) => (
              <AlertItem key={alert.id} {...alert} />
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6">
            <Bell className="h-10 w-10 text-gray-300 mb-2" />
            <h4 className="text-gray-500 font-medium">No alerts found</h4>
            <p className="text-sm text-gray-400 mt-1">
              {activeFilter === 'all' 
                ? 'No alerts to display' 
                : `No ${activeFilter} alerts found`}
            </p>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between">
        <button 
          className="text-sm text-gray-500 hover:text-gray-700"
          onClick={() => setAlerts([])}
        >
          Clear all
        </button>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-800">
          View all alerts
        </button>
      </div>
    </div>
  );
}
  