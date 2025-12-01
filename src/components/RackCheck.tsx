import { useState } from 'react';
import { ArrowLeft, Warehouse, MapPin, Package, AlertCircle, CheckCircle } from 'lucide-react';
import { BarcodeScanner } from './BarcodeScanner';

interface RackCheckProps {
  onBack: () => void;
}

interface RackData {
  rackId: string;
  location: string;
  zone: string;
  capacity: number;
  occupied: number;
  items: Array<{ sku: string; name: string; quantity: number }>;
}

const mockRackData: Record<string, RackData> = {
  'RACK001': {
    rackId: 'RACK001',
    location: 'A-1-01',
    zone: 'Zone A',
    capacity: 100,
    occupied: 75,
    items: [
      { sku: 'SKU12345', name: 'Steel Bolts M8', quantity: 50 },
      { sku: 'SKU67890', name: 'Washers 10mm', quantity: 25 },
    ],
  },
  'RACK002': {
    rackId: 'RACK002',
    location: 'A-1-02',
    zone: 'Zone A',
    capacity: 100,
    occupied: 40,
    items: [
      { sku: 'SKU11111', name: 'Nuts M8', quantity: 40 },
    ],
  },
};

export function RackCheck({ onBack }: RackCheckProps) {
  const [rackData, setRackData] = useState<RackData | null>(null);
  const [error, setError] = useState(false);

  const handleScan = (code: string) => {
    const data = mockRackData[code];
    if (data) {
      setRackData(data);
      setError(false);
    } else {
      setRackData(null);
      setError(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#1e3a52] to-[#2d5f73] text-white p-4 sticky top-0 shadow-lg">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <Warehouse className="w-6 h-6" />
            <h2>Rack Check</h2>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        <div className="bg-white rounded-2xl shadow-md p-5">
          <label className="block text-gray-700 mb-3">Scan Rack Barcode</label>
          <BarcodeScanner onScan={handleScan} placeholder="Scan rack barcode (e.g., RACK001)" />
          <p className="text-gray-500 mt-3">Try: RACK001 or RACK002</p>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-red-900">Rack Not Found</div>
              <p className="text-red-700">The scanned rack code is not in the system.</p>
            </div>
          </div>
        )}

        {rackData && (
          <div className="space-y-4">
            <div className="bg-green-50 border-l-4 border-green-500 rounded-xl p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-green-900">Rack Found</div>
                <p className="text-green-700">Rack information loaded successfully.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-5 space-y-4">
              <div>
                <div className="text-gray-900 mb-3">Rack Information</div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Warehouse className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="text-gray-500">Rack ID</p>
                      <div className="text-gray-900">{rackData.rackId}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <MapPin className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="text-gray-500">Location</p>
                      <div className="text-gray-900">{rackData.location} ({rackData.zone})</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <Package className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="text-gray-500">Capacity</p>
                      <div className="text-gray-900">{rackData.occupied} / {rackData.capacity} units</div>
                      <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full transition-all"
                          style={{ width: `${(rackData.occupied / rackData.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div className="text-gray-900 mb-3">Items in Rack</div>
                <div className="space-y-2">
                  {rackData.items.map((item, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-xl">
                      <div className="flex justify-between items-start mb-1">
                        <div className="text-gray-900">{item.name}</div>
                        <span className="text-gray-600">×{item.quantity}</span>
                      </div>
                      <p className="text-gray-500">{item.sku}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}