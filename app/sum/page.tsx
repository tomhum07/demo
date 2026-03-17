"use client";

import { useState } from "react";
import { logger } from "@/lib/logger";

export function calculateSum(num1: string, num2: string): string {
  const a = parseFloat(num1);
  const b = parseFloat(num2);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    logger.warn("calculateSum received invalid numeric input", { num1, num2 });
    return "Vui lòng nhập số hợp lệ";
  }

  const sum = a + b;
  logger.debug("calculateSum success", { a, b, sum });
  return String(sum);
}

export function simulateMinorError(): string {
  try {
    JSON.parse('{"value": 123');
    return "Không có lỗi";
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    logger.error("Demo error triggered from simulateMinorError", { errorMessage });
    return "Đã ghi log lỗi mô phỏng";
  }
}

export default function SumPage() {
  const [num1, setNum1] = useState<string>("");
  const [num2, setNum2] = useState<string>("");
  const [result, setResult] = useState<string>("");

  const handleCalculate = () => {
    const calculationResult = calculateSum(num1, num2);
    logger.info("User triggered sum calculation", { num1, num2, calculationResult });
    setResult(calculationResult);
  };

  const handleDemoError = () => {
    const demoResult = simulateMinorError();
    setResult(demoResult);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col gap-6 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center text-gray-800">Tính tổng 2 số</h1>

        <div className="flex flex-col gap-1">
          <label htmlFor="num1" className="text-sm font-medium text-gray-600">Số thứ nhất</label>
          <input
            id="num1"
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
            placeholder="Nhập số thứ nhất"
            className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="num2" className="text-sm font-medium text-gray-600">Số thứ hai</label>
          <input
            id="num2"
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
            placeholder="Nhập số thứ hai"
            className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <button
          onClick={handleCalculate}
          className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold rounded-lg px-4 py-2 transition"
        >
          Tính tổng
        </button>

        <button
          onClick={handleDemoError}
          className="bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-semibold rounded-lg px-4 py-2 transition"
        >
          Giả lập lỗi logging
        </button>

        <div className="flex flex-col gap-1">
          <label htmlFor="result" className="text-sm font-medium text-gray-600">Kết quả</label>
          <input
            id="result"
            type="text"
            value={result}
            readOnly
            placeholder="Kết quả sẽ hiển thị ở đây"
            className="border border-gray-200 rounded-lg px-4 py-2 bg-gray-100 text-gray-800 font-semibold focus:outline-none"
          />
        </div>
      </div>
    </main>
  );
}
