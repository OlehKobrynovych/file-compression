'use client';

import { useState, useEffect } from "react";

// Декодування компактних індексів: 959697,329899100,34,24 → [95,96,97,32,98,99,100,34,24]
const decodeIndices = (encoded: string, maxIndex: number): number[] => {
  const result: number[] = [];
  const segments = encoded.split(',');

  for (const segment of segments) {
    if (!segment) continue;

    let pos = 0;
    let prevNum = -1;

    while (pos < segment.length) {
      let found = false;

      // Пробуємо мінімальну довжину що > попереднього
      for (let len = 1; len <= segment.length - pos; len++) {
        const numStr = segment.substring(pos, pos + len);
        const num = parseInt(numStr, 10);

        if (num > prevNum && num <= maxIndex) {
          result.push(num);
          prevNum = num;
          pos += len;
          found = true;
          break;
        }
      }

      if (!found) break;
    }
  }

  return result;
};

export default function ConverterPage() {
  const [inputText, setInputText] = useState("");
  const [dictionary, setDictionary] = useState<string[]>([]);
  const [transformedOutput, setTransformedOutput] = useState<number[]>([]);
  const [binaryReconstructed, setBinaryReconstructed] = useState("");

  useEffect(() => {
    if (!inputText) {
      setDictionary([]);
      setTransformedOutput([]);
      setBinaryReconstructed("");
      return;
    }

    // Розділяємо вхідний текст по '/'
    const parts = inputText.split("/");
    if (parts.length < 2) {
      setDictionary([]);
      setTransformedOutput([]);
      setBinaryReconstructed("");
      return;
    }

    const dictString = parts[0].trim(); // Перший елемент: 504B0304... (HEX строка)
    const indicesString = parts[1].trim(); // Другий елемент: індекси

    // 1️⃣ Парсимо словник - розділяємо по 2 символи
    const newDictionary: string[] = [];
    for (let i = 0; i < dictString.length; i += 2) {
      const hex = dictString.substring(i, i + 2);
      if (hex.length === 2) {
        newDictionary.push(hex);
      }
    }

    // 2️⃣ Декодуємо компактні індекси
    const indices = decodeIndices(indicesString, newDictionary.length - 1);

    // 3️⃣ Відновлюємо бінарний код (HEX -> binary)
    const hexToBinary = (hex: string): string => {
      return parseInt(hex, 16).toString(2).padStart(8, '0');
    };
    const reconstructed = indices.map((idx) => hexToBinary(newDictionary[idx])).join("");

    setDictionary(newDictionary);
    setTransformedOutput(indices);
    setBinaryReconstructed(reconstructed);
  }, [inputText]);

  const handleTextInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-2xl font-bold mb-4">Binary Reconstructor</h1>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Input Text:</h2>
        <textarea
          className="w-full h-32 p-2 border border-gray-300 rounded"
          value={inputText}
          onChange={handleTextInputChange}
          placeholder="Enter text in format: 504B0304.../0,1,2,0,3..."
        />
      </div>

      {(dictionary.length > 0 || transformedOutput.length > 0) && (
        <div className="mt-4 p-4 border border-gray-200 rounded bg-gray-50">
          <h2 className="text-xl font-bold mb-2">Dictionary ({dictionary.length} unique bytes):</h2>
          <div className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[200px] overflow-auto">
            {dictionary.join(',')}
          </div>

          <h2 className="text-xl font-bold mt-4 mb-2">
            Transformed Output (indices): ({transformedOutput.length} characters, {new Blob([transformedOutput.join("")]).size} bytes)
          </h2>
          <p className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[200px] overflow-auto">
            {transformedOutput.join("")}
          </p>

          <h2 className="text-xl font-bold mt-4 mb-2">
            Reconstructed Binary: ({binaryReconstructed.length} characters)
          </h2>
          <p className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[200px] overflow-auto">
            {binaryReconstructed}
          </p>
          <p className="text-sm text-gray-600 mt-2">
            Size: {Math.floor(binaryReconstructed.length / 8)} bytes
          </p>
        </div>
      )}
    </div>
  );
}
