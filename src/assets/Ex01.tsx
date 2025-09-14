import React from "react";
type Callback = (result: number) => void;
function calculate(a: number, b: number, callback: Callback): void {
  const sum: number = a + b;
  callback(sum);
}
export default function App() {
  const handleResult = (result: number): void => {
    console.log("Kết quả phép cộng là:", result);
  };
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Demo hàm calculate</h1>
      <button onClick={() => calculate(5, 7, handleResult)} className="mt-3 px-4 py-2 bg-blue-500 text-white rounded-lg">Tính 5 + 7
      </button>
    </div>
  );
}
