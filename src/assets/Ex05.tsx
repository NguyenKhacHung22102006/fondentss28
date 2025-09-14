import React, { useState } from "react";
type Callback = (result: boolean) => void;
function checkCondition(condition: boolean, callback: Callback): void {
  setTimeout(() => {
    callback(condition);
  }, 1000);
}
export default function App() {
  const [message, setMessage] = useState<string>("Chưa kiểm tra");
  const display: Callback = (result: boolean) => {
    setMessage(`Điều kiện trả về: ${result}`);
    console.log("Điều kiện trả về:", result);
  };

  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-3">Demo checkCondition</h1>
      <button
        onClick={() => checkCondition(true, display)}
        className="px-4 py-2 bg-green-600 text-white rounded-lg mr-2"> Kiểm tra True</button>
      <button
        onClick={() => checkCondition(false, display)}
        className="px-4 py-2 bg-red-600 text-white rounded-lg"> Kiểm tra False</button>
      <p className="mt-4">{message}</p>
    </div>
  );
}
