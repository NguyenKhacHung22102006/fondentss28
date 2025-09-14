import React, { useState } from "react";
type Callback = (num: number) => void;
function displayNumbers(callback: Callback, delay: number): void {
  let count: number = 1;

  setInterval(() => {
    callback(count);
    count++;
  }, delay);
}
export default function App() {
  const [logs, setLogs] = useState<number[]>([]);
  const handleCallback: Callback = (num: number) => {
    setLogs((prev) => [...prev, num]); 
    console.log("Số thứ tự:", num);    
  };

  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-3">Demo displayNumbers</h1>
      <button
        onClick={() => displayNumbers(handleCallback, 1000)}
        className="px-4 py-2 bg-green-600 text-white rounded-lg">Bắt đầu in số</button>
      <ul className="mt-3 list-disc pl-5">
        {logs.map((num, index) => (
          <li key={index}>Số thứ tự: {num}</li>
        ))}
      </ul>
    </div>
  );
}
