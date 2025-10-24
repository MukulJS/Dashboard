'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Sidebar from '../../components/Sidebar';
import BarChart from '../../components/BarChart';
import DonutChart from '../../components/DonutChart';
import CircularProgress from '../../components/CircularProgress';
import LineChart from '../../components/LineChart';
import TwoSumWidget from '../../components/TwoSumWidget';
import { revenueData, orderTimeData, ratingData, mostOrderedFood, orderData } from '../../data/mock';

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onSearch={setSearchTerm} searchTerm={searchTerm} />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-4 md:p-6 mt-16 md:mt-0">
          <div className="max-w-7xl mx-auto">
            {/* Dashboard Title */}
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8">Dashboard</h1>
            
            {/* Main Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4 lg:gap-6 mb-4 md:mb-6 lg:mb-8">
              {/* Revenue Card */}
              <div className="bg-white rounded-lg shadow-sm border p-3 md:p-4 lg:p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Revenue</h2>
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                    View Report
                  </button>
                </div>
                
                <div className="mb-4">
                  <div className="text-2xl font-bold text-gray-900 mb-1">₹78,520</div>
                  <div className="text-sm text-green-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                    </svg>
                    2.1% vs last week
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Sales from 1-12 Dec, 2024</div>
                </div>
                
                <BarChart data={revenueData} />
              </div>

              {/* Order Time Card */}
              <div className="bg-white rounded-lg shadow-sm border p-3 md:p-4 lg:p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Order Time</h2>
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                    View Report
                  </button>
                </div>
                
                <div className="text-xs text-gray-500 mb-4">From 1-6 Dec, 2024</div>
                
                <div className="flex items-center justify-center mb-4">
                  <DonutChart data={orderTimeData} />
                </div>
                
                <div className="space-y-2">
                  {orderTimeData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${item.color}`}></div>
                        <span className="text-gray-700">{item.period}</span>
                      </div>
                      <span className="text-gray-900 font-medium">{item.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
              {/* Your Rating Card */}
              <div className="bg-white rounded-lg shadow-sm border p-3 md:p-4 lg:p-6 hover:shadow-md transition-shadow duration-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Your Rating</h2>
                <p className="text-sm text-gray-600 mb-6">Customer feedback and ratings for our services</p>
                
                <div className="space-y-6">
                  {ratingData.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <CircularProgress 
                        percentage={item.percentage} 
                        color={item.color}
                        size={50}
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.category}</div>
                        <div className="text-xs text-gray-500">{item.percentage}% rating</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Most Ordered Food Card */}
              <div className="bg-white rounded-lg shadow-sm border p-3 md:p-4 lg:p-6 hover:shadow-md transition-shadow duration-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Most Ordered Food</h2>
                <p className="text-sm text-gray-600 mb-6">Top selling dishes from our menu</p>
                
                <div className="space-y-4">
                  {mostOrderedFood.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl">{item.image}</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-500">{item.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Card */}
              <div className="bg-white rounded-lg shadow-sm border p-3 md:p-4 lg:p-6 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Order</h2>
                  <button className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
                    View Report
                  </button>
                </div>
                
                <div className="mb-4">
                  <div className="text-2xl font-bold text-gray-900 mb-1">2.568</div>
                  <div className="text-sm text-red-600 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                    </svg>
                    2.1% vs last week
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Sales from 1-6 Dec, 2024</div>
                </div>
                
                <LineChart data={orderData} />
              </div>

              {/* Two Sum Widget */}
              <TwoSumWidget />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
