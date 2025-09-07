import { useState, useEffect } from "react";
import React from 'react'
import QRCode from "react-qr-code";

function QRGenerator() {
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const [qrString, setQrString] = useState("");
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("qrHistory");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("qrHistory", JSON.stringify(history));
  }, [history]);

  const generateQR = () => {
    if (!upiId || !amount) return alert("Enter UPI ID and Amount");
    const qrData = `upi://pay?pa=${upiId}&am=${amount}&tn=${purpose}&cu=INR`;
    setQrString(qrData);

    const newEntry = {
      id: Date.now(),
      upiId,
      amount,
      purpose,
      qrData,
      createdAt: new Date().toLocaleString(),
    };

    setHistory([newEntry, ...history]);
    setUpiId("");
    setAmount("");
    setPurpose("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          💸 UPI QR Generator
        </h1>

        {/* Input Form */}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Enter UPI ID"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Enter Purpose (optional)"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
          <button
            onClick={generateQR}
            className="w-full bg-indigo-600 text-white font-medium py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Generate QR
          </button>
        </div>

        {/* QR Display */}
        {qrString && (
          <div className="mt-6 flex flex-col items-center">
            <QRCode value={qrString} size={200} />
            <p className="mt-3 text-sm text-gray-600 break-all text-center">
              {qrString}
            </p>
          </div>
        )}
      </div>

      {/* History Section */}
      {history.length > 0 && (
        <div className="w-full max-w-md mt-8">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">History</h2>
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white shadow rounded-xl p-4"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {item.amount} INR → {item.upiId}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.purpose || "No purpose"} • {item.createdAt}
                  </p>
                </div>
                <QRCode value={item.qrData} size={64} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default QRGenerator;
