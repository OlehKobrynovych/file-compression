'use client';

import { useEffect, useState } from 'react';

interface RLEBinaryTransformerProps {
  binaryData: string;
}

// Форматує число: якщо > 9, записує як цифра+цифра (11 → 1+1)
const formatNumber = (n: number): string => {
  if (n > 9) {
    return n.toString().split('').join('+');
  }
  return n.toString();
};

// Стискає масив: послідовності > 2 однакових елементів → значення*кількість або #кількість для 1
const compressArray = (arr: number[]): string => {
  if (arr.length === 0) return '';

  const result: string[] = [];
  let i = 0;

  while (i < arr.length) {
    const value = arr[i];
    let count = 1;

    // Рахуємо кількість однакових елементів підряд
    while (i + count < arr.length && arr[i + count] === value) {
      count++;
    }

    if (count > 2) {
      // Більше 2 підряд - стискаємо
      if (value === 1) {
        result.push(`#${count}`);
      } else {
        result.push(`${formatNumber(value)}*${count}`);
      }
    } else {
      // 1-2 елементи - просто записуємо
      for (let j = 0; j < count; j++) {
        result.push(formatNumber(value));
      }
    }

    i += count;
  }

  return result.join('');
};

// RLE (Run-Length Encoding) для бінарних даних
// Формат: [кількості_одиниць]/[кількості_нулів]/маркер
// Маркер 0 або 1 вказує з якого біту починається код
const encodeBinaryRLE = (binary: string): { ones: number[]; zeros: number[]; startMarker: number } => {
  if (!binary) return { ones: [], zeros: [], startMarker: 0 };

  const ones: number[] = [];
  const zeros: number[] = [];
  const startMarker = binary[0] === '1' ? 1 : 0;

  let i = 0;

  while (i < binary.length) {
    const currentBit = binary[i];
    let count = 0;

    // Рахуємо кількість однакових бітів підряд
    while (i < binary.length && binary[i] === currentBit) {
      count++;
      i++;
    }

    if (currentBit === '1') {
      ones.push(count);
    } else {
      zeros.push(count);
    }
  }

  return { ones, zeros, startMarker };
};

export default function RLEBinaryTransformer({ binaryData }: RLEBinaryTransformerProps) {
  const [onesArray, setOnesArray] = useState<number[]>([]);
  const [zerosArray, setZerosArray] = useState<number[]>([]);
  const [startMarker, setStartMarker] = useState<number>(0);
  const [output, setOutput] = useState('');

  useEffect(() => {
    if (!binaryData) {
      setOnesArray([]);
      setZerosArray([]);
      setStartMarker(0);
      setOutput('');
      return;
    }

    const { ones, zeros, startMarker: marker } = encodeBinaryRLE(binaryData);
    setOnesArray(ones);
    setZerosArray(zeros);
    setStartMarker(marker);

    // Формуємо вихідний рядок зі стисненням
    const compressedOnes = compressArray(ones);
    const compressedZeros = compressArray(zeros);
    const outputStr = `${compressedOnes}/${compressedZeros}/${marker}`;
    setOutput(outputStr);
  }, [binaryData]);

  if (!binaryData) {
    return null;
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
  };

  return (
    <div className="mt-4 p-4 border border-gray-200 rounded bg-gray-50">
      <h2 className="text-xl font-bold mb-2">RLE Binary Transformation</h2>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">
          Ones Array ({onesArray.length} elements):
        </h3>
        <div className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[150px] overflow-auto">
          [{onesArray.join(', ')}]
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">
          Zeros Array ({zerosArray.length} elements):
        </h3>
        <div className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[150px] overflow-auto">
          [{zerosArray.join(', ')}]
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">Start Marker:</h3>
        <div className="font-mono bg-gray-100 p-3 rounded text-sm">
          {startMarker} (binary starts with {startMarker === 1 ? 'one' : 'zero'})
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-1">RLE Output:</h3>
        <p className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[200px] overflow-auto">
          {output}
        </p>
        <div className="flex items-center gap-4 mt-2">
          <p className="text-sm text-gray-600">
            Size: {new Blob([output]).size} bytes (original binary: {Math.floor(binaryData.length / 8)} bytes)
          </p>
          <button
            onClick={handleCopy}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Copy
          </button>
        </div>
      </div>
    </div>
  );
}
