'use client';

import { useState, useEffect } from 'react';

// Декодує RLE формат назад у бінарний код
// Формат вводу: [масив_одиниць]/[масив_нулів]/маркер
// Маркер 0 або 1 вказує з якого біту починається код
const decodeRLEtoBinary = (input: string): string => {
  const match = input.match(/\[([^\]]*)\]\/\[([^\]]*)\]\/(\d)/);
  if (!match) return '';

  const onesStr = match[1].trim();
  const zerosStr = match[2].trim();
  const startMarker = parseInt(match[3], 10);

  const ones = onesStr ? onesStr.split(',').map((n) => parseInt(n.trim(), 10)) : [];
  const zeros = zerosStr ? zerosStr.split(',').map((n) => parseInt(n.trim(), 10)) : [];

  if (ones.length === 0 && zeros.length === 0) return '';

  let result = '';
  let onesIndex = 0;
  let zerosIndex = 0;
  let currentBitIsOne = startMarker === 1;

  while (onesIndex < ones.length || zerosIndex < zeros.length) {
    if (currentBitIsOne) {
      if (onesIndex < ones.length) {
        result += '1'.repeat(ones[onesIndex]);
        onesIndex++;
      }
    } else {
      if (zerosIndex < zeros.length) {
        result += '0'.repeat(zeros[zerosIndex]);
        zerosIndex++;
      }
    }
    currentBitIsOne = !currentBitIsOne;
  }

  return result;
};

// Конвертує бінарний рядок у масив байтів
const binaryToBytes = (binary: string): Uint8Array => {
  const bytes: number[] = [];
  for (let i = 0; i < binary.length; i += 8) {
    const chunk = binary.substring(i, i + 8);
    if (chunk.length === 8) {
      bytes.push(parseInt(chunk, 2));
    }
  }
  return new Uint8Array(bytes);
};

export default function RLEConverterPage() {
  const [inputText, setInputText] = useState('');
  const [binaryOutput, setBinaryOutput] = useState('');
  const [hexOutput, setHexOutput] = useState('');

  useEffect(() => {
    if (!inputText) {
      setBinaryOutput('');
      setHexOutput('');
      return;
    }

    const binary = decodeRLEtoBinary(inputText);
    setBinaryOutput(binary);

    // Генеруємо HEX для зручності
    const bytes = binaryToBytes(binary);
    const hex = Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, '0').toUpperCase())
      .join(' ');
    setHexOutput(hex);
  }, [inputText]);

  const handleTextInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
  };

  const handleDownload = () => {
    if (!binaryOutput) return;
    const bytes = binaryToBytes(binaryOutput);
    const blob = new Blob([bytes], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'decoded_file';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-2xl font-bold mb-4">RLE Binary Decoder</h1>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Input RLE Format:</h2>
        <textarea
          className="w-full h-32 p-2 border border-gray-300 rounded font-mono text-sm"
          value={inputText}
          onChange={handleTextInputChange}
          placeholder="[1,1,1,1,1,1,3,...]/[3,2,1,1,5,...]/1"
        />
        <p className="text-sm text-gray-500 mt-1">
          Format: [ones_counts]/[zeros_counts]/marker — marker 0 or 1 indicates starting bit
        </p>
      </div>

      {binaryOutput && (
        <div className="mt-4 p-4 border border-gray-200 rounded bg-gray-50">
          <h2 className="text-xl font-bold mb-2">Decoded Binary:</h2>
          <div className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[200px] overflow-auto">
            {binaryOutput}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Length: {binaryOutput.length} bits ({Math.floor(binaryOutput.length / 8)} bytes)
          </p>

          {hexOutput && (
            <>
              <h2 className="text-xl font-bold mt-4 mb-2">HEX Representation:</h2>
              <div className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[150px] overflow-auto">
                {hexOutput}
              </div>
            </>
          )}

          <button
            onClick={handleDownload}
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Download as File
          </button>
        </div>
      )}
    </div>
  );
}
