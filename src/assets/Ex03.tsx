import React from "react";
type Callback = (value: number, index: number) => void;
function processArray(arr: number[], callback: Callback): void {
  arr.forEach((value, index) => {
    setTimeout(() => {
      callback(value, index);
    }, (index + 1) * 1000); 
  });
}
export default function App() {
  const numbers: number[] = [1, 2, 3, 4, 5];
  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-3">Demo processArray</h1>
      <button
        onClick={() =>
          processArray(numbers, (value, index) => {
            console.log(`Phần tử thứ ${index + 1}: ${value}`);
          })
        }
         className="px-4 py-2 bg-blue-600 text-white rounded-lg" > Bắt đầu in mảng
      </button>
    </div>
  );
}
