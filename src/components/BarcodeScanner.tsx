import { useState } from 'react';
import { Camera, Keyboard } from 'lucide-react';

interface BarcodeScannerProps {
  onScan: (code: string) => void;
  placeholder?: string;
}

export function BarcodeScanner({ onScan, placeholder = 'Enter or scan barcode' }: BarcodeScannerProps) {
  const [inputValue, setInputValue] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    if (inputValue.trim()) {
      onScan(inputValue.trim());
      setInputValue('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleScan();
    }
  };

  const simulateScan = () => {
    setIsScanning(true);
    // Simulate camera scanning
    setTimeout(() => {
      const mockCode = 'SKU' + Math.floor(Math.random() * 100000).toString().padStart(5, '0');
      setInputValue(mockCode);
      onScan(mockCode);
      setIsScanning(false);
    }, 1500);
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <Keyboard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <div className="flex gap-3">
        <button
          onClick={handleScan}
          disabled={!inputValue.trim()}
          className="flex-1 bg-blue-600 text-white py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        >
          Submit
        </button>
        <button
          onClick={simulateScan}
          disabled={isScanning}
          className="flex-1 bg-gray-800 text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors disabled:opacity-50"
        >
          <Camera className="w-5 h-5" />
          {isScanning ? 'Scanning...' : 'Scan'}
        </button>
      </div>
    </div>
  );
}
