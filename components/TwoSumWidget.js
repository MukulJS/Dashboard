'use client';

import { useState } from 'react';
import { twoSum } from '../../utils/twoSum';

export default function TwoSumWidget() {
  const [numbers, setNumbers] = useState('');
  const [target, setTarget] = useState('');
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const numArray = numbers.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
    const targetNum = parseInt(target);
    
    if (numArray.length < 2 || isNaN(targetNum)) {
      setResult('Please enter valid numbers');
      return;
    }
    
    const indices = twoSum(numArray, targetNum);
    setResult(indices.length > 0 ? `Indices: [${indices.join(', ')}]` : 'No solution found');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 md:p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Two Sum Calculator</h2>
      <p className="text-sm text-gray-600 mb-4">Find two numbers that add up to a target</p>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Numbers (comma separated)
          </label>
          <input
            type="text"
            value={numbers}
            onChange={(e) => setNumbers(e.target.value)}
            placeholder="2, 7, 11, 15"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Sum
          </label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="9"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Calculate
        </button>
        
        {result && (
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <p className="text-sm font-medium text-gray-900">Result:</p>
            <p className="text-sm text-gray-700">{result}</p>
          </div>
        )}
      </div>
    </div>
  );
}
