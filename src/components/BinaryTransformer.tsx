'use client';

import { useEffect, useState } from 'react';

interface BinaryTransformerProps {
  binaryData: string;
}

// Конвертує бінарний рядок (8 біт) в HEX
const binaryToHex = (binary: string): string => {
  return parseInt(binary, 2).toString(16).toUpperCase().padStart(2, '0');
};

// Компактне кодування індексів: кома тільки якщо поточний >= наступного
const encodeIndices = (indices: number[]): string => {
  let result = '';
  for (let i = 0; i < indices.length; i++) {
    result += indices[i];
    // Додаємо кому якщо поточний >= наступного (або це останній елемент)
    if (i < indices.length - 1 && indices[i] >= indices[i + 1]) {
      result += ',';
    }
  }
  return result;
};

export default function BinaryTransformer({ binaryData }: BinaryTransformerProps) {
  const [dictionary, setDictionary] = useState<string[]>([]); // зберігаємо в HEX
  const [transformedOutput, setTransformedOutput] = useState<number[]>([]);

  useEffect(() => {
    if (!binaryData) {
      setDictionary([]);
      setTransformedOutput([]);
      return;
    }

    const newDictionary: string[] = [];
    const newTransformedOutput: number[] = [];

    // Process the binary data in 8-bit chunks
    for (let i = 0; i < binaryData.length; i += 8) {
      const chunk = binaryData.substring(i, i + 8);
      if(chunk.length < 8) continue; // Skip incomplete chunks

      const hexValue = binaryToHex(chunk);
      let existingIndex = newDictionary.indexOf(hexValue);

      if (existingIndex !== -1) {
        newTransformedOutput.push(existingIndex);
      } else {
        const newIndex = newDictionary.length;
        newDictionary.push(hexValue);
        newTransformedOutput.push(newIndex);
      }
    }

    setDictionary(newDictionary);
    setTransformedOutput(newTransformedOutput);

  }, [binaryData]);

  if (!binaryData) {
    return null;
  }

  // Компактний формат: 504B0304.../959697,329899100,34,24
  const dictionaryStr = dictionary.join(''); // без ком - просто HEX строка
  const indicesStr = encodeIndices(transformedOutput);
  const fullOutput = `${dictionaryStr}/${indicesStr}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(fullOutput);
  };

  return (
    <div className="mt-4 p-4 border border-gray-200 rounded bg-gray-50">
      <h2 className="text-xl font-bold mb-2">Binary Transformation</h2>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-1">Dictionary ({dictionary.length} unique bytes):</h3>
        <div className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[300px] overflow-auto">
          {dictionaryStr}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-1">Transformed Output: ({transformedOutput.length} characters)</h3>
        <p className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[300px] overflow-auto">
          {fullOutput}
        </p>
        <div className="flex items-center gap-4 mt-2">
          <p className="text-sm text-gray-600">
            Size: {new Blob([fullOutput]).size} bytes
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
