import React, { useState } from "react";
type Callback = () => void;
function delayedCallback(callback: Callback, delay: number): void {
  setTimeout(callback, delay);
}
export default function App() {
  const [message, setMessage] = useState<string>("Chưa chạy callback");
  const handleCallback: Callback = () => {
    setMessage("Callback đã được gọi sau 2 giây");
  };

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-3">Demo delayedCallback</h1>
      <p className="mb-3">{message}</p>
      <button onClick={() => delayedCallback(handleCallback, 2000)} className="px-4 py-2 bg-green-600 text-white rounded-lg">Gọi callback sau 2 giây
      </button>
    </div>
  );
}
