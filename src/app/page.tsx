"use client";

import BinaryTransformer from '@/components/BinaryTransformer';
import RLEBinaryTransformer from '@/components/RLEBinaryTransformer';
import { useState } from 'react';

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [binaryOutput, setBinaryOutput] = useState('');
  const [hexOutput, setHexOutput] = useState('');
  const [sizeInBytes, setSizeInBytes] = useState(0);
  const [fileName, setFileName] = useState<string | null>(null);

  const clearOutputs = () => {
    setBinaryOutput('');
    setHexOutput('');
    setSizeInBytes(0);
    setFileName(null);
  };

  const handleTextInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);
    clearOutputs(); // Clear file-related outputs

    if (text) {
      const encoder = new TextEncoder();
      const utf8Bytes = encoder.encode(text);

      const binary = Array.from(utf8Bytes)
        .map(byte => byte.toString(2).padStart(8, '0'))
        .join('');
      setBinaryOutput(binary);

      const hex = Array.from(utf8Bytes)
        .map(byte => byte.toString(16).padStart(2, '0').toUpperCase())
        .join(' ');
      setHexOutput(hex);

      setSizeInBytes(utf8Bytes.length);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setInputText(''); // Clear text input
    clearOutputs(); // Clear previous outputs

    if (file) {
      setFileName(file.name);
      const reader = new FileReader();

      reader.onload = (event) => {
        const arrayBuffer = event.target?.result as ArrayBuffer;
        const uint8Array = new Uint8Array(arrayBuffer);

        const binary = Array.from(uint8Array)
          .map(byte => byte.toString(2).padStart(8, '0'))
          .join('');
        setBinaryOutput(binary);

        const hex = Array.from(uint8Array)
          .map(byte => byte.toString(16).padStart(2, '0').toUpperCase())
          .join(' ');
        setHexOutput(hex);

        setSizeInBytes(uint8Array.length);
      };

      reader.readAsArrayBuffer(file);
    }
  };

  return (
    <div className="min-h-screen bg-white p-8">
      <h1 className="text-2xl font-bold mb-4">File/Text Converter</h1>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">Text Input:</h2>
        <textarea
          className="w-full h-32 p-2 border border-gray-300 rounded"
          value={inputText}
          onChange={handleTextInputChange}
          placeholder="Enter text here..."
        />
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-2">File Upload:</h2>
        <input
          type="file"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />
      </div>

      {(binaryOutput || hexOutput || sizeInBytes > 0) && (
        <div className="mt-4 p-4 border border-gray-200 rounded bg-gray-50">
          <h2 className="text-xl font-bold mb-2">
            Output {fileName ? `for: ${fileName}` : 'for text input'}:
          </h2>
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-1">Size:</h3>
            <p className="font-mono bg-gray-100 p-3 rounded break-words text-sm">
              {sizeInBytes} bytes
            </p>
          </div>
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-1">Binary Output: ({binaryOutput.length} characters)</h3>
            <p className="font-mono bg-gray-100 p-3 rounded break-words text-sm max-h-[200px] overflow-auto">
              {binaryOutput || '...'}
            </p>
          </div>
        </div>
      )}
      
      <BinaryTransformer binaryData={binaryOutput} />
      <RLEBinaryTransformer binaryData={binaryOutput} />
    </div>
  );
}

