import { useState } from 'react';
import { ArrowLeft, Package, CheckCircle, XCircle, AlertCircle, ClipboardCheck } from 'lucide-react';
import { BarcodeScanner } from './BarcodeScanner';

interface MaterialIncomingProps {
  onBack: () => void;
}

interface IncomingOrder {
  orderId: string;
  supplier: string;
  expectedDate: string;
  items: Array<{
    sku: string;
    name: string;
    expectedQty: number;
    receivedQty: number;
    verified: boolean;
  }>;
}

const mockOrders: Record<string, IncomingOrder> = {
  'PO2024001': {
    orderId: 'PO2024001',
    supplier: 'ABC Steel Supplies',
    expectedDate: '2024-11-25',
    items: [
      { sku: 'SKU12345', name: 'Steel Bolts M8', expectedQty: 100, receivedQty: 0, verified: false },
      { sku: 'SKU67890', name: 'Washers 10mm', expectedQty: 200, receivedQty: 0, verified: false },
    ],
  },
  'PO2024002': {
    orderId: 'PO2024002',
    supplier: 'XYZ Materials',
    expectedDate: '2024-11-26',
    items: [
      { sku: 'SKU11111', name: 'Nuts M8', expectedQty: 150, receivedQty: 0, verified: false },
    ],
  },
};

export function MaterialIncoming({ onBack }: MaterialIncomingProps) {
  const [order, setOrder] = useState<IncomingOrder | null>(null);
  const [currentItemIndex, setCurrentItemIndex] = useState<number | null>(null);
  const [quantity, setQuantity] = useState('');
  const [error, setError] = useState('');

  const handleOrderScan = (code: string) => {
    const orderData = mockOrders[code];
    if (orderData) {
      setOrder(orderData);
      setCurrentItemIndex(null);
      setError('');
    } else {
      setOrder(null);
      setError('Purchase order not found');
    }
  };

  const handleItemScan = (code: string) => {
    if (!order) return;

    const itemIndex = order.items.findIndex(item => item.sku === code);
    if (itemIndex !== -1) {
      setCurrentItemIndex(itemIndex);
      setError('');
    } else {
      setError('Item not found in this purchase order');
    }
  };

  const handleVerify = () => {
    if (currentItemIndex === null || !order) return;

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      setError('Please enter a valid quantity');
      return;
    }

    const updatedOrder = { ...order };
    updatedOrder.items[currentItemIndex].receivedQty = qty;
    updatedOrder.items[currentItemIndex].verified = true;
    setOrder(updatedOrder);
    setQuantity('');
    setCurrentItemIndex(null);
  };

  const allItemsVerified = order?.items.every(item => item.verified) ?? false;
  const hasDiscrepancy = order?.items.some(item => item.verified && item.receivedQty !== item.expectedQty) ?? false;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#1e3a52] to-[#2d5f73] text-white p-4 sticky top-0 shadow-lg">
        <div className="max-w-md mx-auto flex items-center gap-3">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <Package className="w-6 h-6" />
            <h2>Material Incoming</h2>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        <div className="bg-white rounded-2xl shadow-md p-5">
          <label className="block text-gray-700 mb-3">Scan Purchase Order</label>
          <BarcodeScanner onScan={handleOrderScan} placeholder="Scan PO barcode (e.g., PO2024001)" />
          <p className="text-gray-500 mt-3">Try: PO2024001 or PO2024002</p>
        </div>

        {error && !order && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-red-900">Error</div>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {order && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-md p-5">
              <div className="text-gray-900 mb-4">Purchase Order Details</div>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">PO Number:</span>
                  <span className="text-gray-900">{order.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Supplier:</span>
                  <span className="text-gray-900">{order.supplier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Expected Date:</span>
                  <span className="text-gray-900">{order.expectedDate}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-5">
              <label className="block text-gray-700 mb-3">Scan Item to Verify</label>
              <BarcodeScanner onScan={handleItemScan} placeholder="Scan item barcode" />
            </div>

            {currentItemIndex !== null && (
              <div className="bg-blue-50 border-l-4 border-blue-500 rounded-xl p-5">
                <div className="text-blue-900 mb-3">Verify Item Quantity</div>
                <div className="text-gray-900 mb-1">{order.items[currentItemIndex].name}</div>
                <p className="text-gray-600 mb-4">Expected: {order.items[currentItemIndex].expectedQty} units</p>
                
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter received quantity"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
                />
                
                {error && (
                  <p className="text-red-600 mb-3">{error}</p>
                )}
                
                <button
                  onClick={handleVerify}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Verify & Confirm
                </button>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-md p-5">
              <div className="text-gray-900 mb-4">Items Verification Status</div>
              
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-xl border-2 ${
                      item.verified 
                        ? item.receivedQty === item.expectedQty
                          ? 'bg-green-50 border-green-200'
                          : 'bg-amber-50 border-amber-200'
                        : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="text-gray-900 mb-1">{item.name}</div>
                        <p className="text-gray-600">{item.sku}</p>
                      </div>
                      {item.verified ? (
                        item.receivedQty === item.expectedQty ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-amber-600" />
                        )
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Expected: {item.expectedQty}</span>
                      {item.verified && (
                        <span className={
                          item.receivedQty === item.expectedQty 
                            ? 'text-green-700' 
                            : 'text-amber-700'
                        }>
                          Received: {item.receivedQty}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {allItemsVerified && (
              <div className={`${hasDiscrepancy ? 'bg-amber-50 border-amber-500' : 'bg-green-50 border-green-500'} border-l-4 rounded-xl p-5`}>
                <div className="flex items-start gap-3">
                  {hasDiscrepancy ? (
                    <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
                  ) : (
                    <ClipboardCheck className="w-6 h-6 text-green-600 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <div className={hasDiscrepancy ? 'text-amber-900' : 'text-green-900'}>
                      {hasDiscrepancy ? 'Verification Complete with Discrepancies' : 'Verification Complete'}
                    </div>
                    <p className={hasDiscrepancy ? 'text-amber-700' : 'text-green-700'}>
                      {hasDiscrepancy 
                        ? 'Some items have quantity discrepancies. Please review before confirming.'
                        : 'All items verified successfully. Ready to receive into inventory.'
                      }
                    </p>
                    <button className={`mt-3 w-full ${hasDiscrepancy ? 'bg-amber-600 hover:bg-amber-700' : 'bg-green-600 hover:bg-green-700'} text-white py-3 rounded-xl transition-colors`}>
                      {hasDiscrepancy ? 'Report & Confirm' : 'Confirm Receipt'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}