import React, { useState, useMemo } from 'react';
import { 
  Building2, 
  TrendingUp, 
  Coins, 
  ArrowUpRight, 
  ArrowDownRight, 
  ChevronRight, 
  AlertTriangle,
  Clock,
  CheckCircle2,
  Trash2,
  Activity
} from 'lucide-react';
import { mockAssets, mockOrderBook, mockRecentTrades } from '../data';
import { OrderBookItem } from '../types';

interface SecondaryMarketProps {
  onRegisterTransaction: (assetName: string, type: 'BUY' | 'SELL', amount: number) => void;
}

export default function SecondaryMarket({ onRegisterTransaction }: SecondaryMarketProps) {
  const [selectedAssetId, setSelectedAssetId] = useState('asset-reit-1'); // default to Embassy REIT
  
  // Local states for custom orders
  const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY');
  const [limitPrice, setLimitPrice] = useState<number>(348.50);
  const [quantity, setQuantity] = useState<number>(100);
  
  // Live simulated lists
  const [activeBidsAndAsks, setActiveBidsAndAsks] = useState<OrderBookItem[]>(mockOrderBook);
  const [recentTrades, setRecentTrades] = useState(mockRecentTrades);
  const [myOpenOrders, setMyOpenOrders] = useState<OrderBookItem[]>([]);
  
  // Form status feedback
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  // Asset profiles eligible for secondary trading
  const tradableAssets = useMemo(() => {
    return mockAssets; // all are displayable, although we highlight listed ones
  }, []);

  const selectedAsset = useMemo(() => {
    return mockAssets.find(a => a.id === selectedAssetId) || mockAssets[0];
  }, [selectedAssetId]);

  // Sync default price when changing asset
  React.useEffect(() => {
    if (selectedAsset) {
      setLimitPrice(selectedAsset.nav || 100);
    }
  }, [selectedAssetId]);

  // Filter order book for selected asset
  const filteredBids = useMemo(() => {
    return activeBidsAndAsks
      .filter(o => o.assetId === selectedAssetId && o.type === 'BUY')
      .sort((a, b) => b.price - a.price); // highest buy bids on top
  }, [activeBidsAndAsks, selectedAssetId]);

  const filteredAsks = useMemo(() => {
    return activeBidsAndAsks
      .filter(o => o.assetId === selectedAssetId && o.type === 'SELL')
      .sort((a, b) => a.price - b.price); // lowest sell asks on top
  }, [activeBidsAndAsks, selectedAssetId]);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity <= 0 || limitPrice <= 0) return;

    const total = limitPrice * quantity;
    const newOrder: OrderBookItem = {
      id: 'ord-' + Math.floor(Math.random() * 100000),
      assetId: selectedAssetId,
      type: tradeType,
      price: limitPrice,
      quantity,
      total,
      timestamp: new Date().toLocaleTimeString('en-GB'),
      status: 'OPEN'
    };

    // Append to open orders and overall order book
    setMyOpenOrders(prev => [newOrder, ...prev]);
    setActiveBidsAndAsks(prev => [newOrder, ...prev]);
    setFeedbackMsg(`Limit ${tradeType} Order placed for ${quantity} units at ₹${limitPrice}`);

    // Trigger simulated "Matched!" after 3.5 seconds
    setTimeout(() => {
      // Shift from open to filled
      setMyOpenOrders(prev => prev.filter(o => o.id !== newOrder.id));
      
      // Update order book status to FILLED
      setActiveBidsAndAsks(prev => prev.map(o => o.id === newOrder.id ? { ...o, status: 'FILLED' } : o));
      
      // Add to matched trade ticker
      const newTrade = {
        id: 'trd-' + Math.floor(Math.random() * 10000),
        assetId: selectedAssetId,
        price: limitPrice,
        quantity,
        time: new Date().toLocaleTimeString('en-GB'),
        type: tradeType
      };
      setRecentTrades(prev => [newTrade, ...prev]);
      
      // Register transaction inside parent state ledger
      onRegisterTransaction(selectedAsset.name, tradeType, total);
      setFeedbackMsg(`Order Matched! Executed ${quantity} units of ${selectedAsset.name} at ₹${limitPrice}`);

      setTimeout(() => setFeedbackMsg(null), 5000);
    }, 3500);
  };

  const handleCancelOrder = (orderId: string) => {
    setMyOpenOrders(prev => prev.filter(o => o.id !== orderId));
    setActiveBidsAndAsks(prev => prev.filter(o => o.id !== orderId));
    setFeedbackMsg("Order cancelled successfully.");
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const formatCurrency = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 bg-[#050505] text-white">
      {/* Disclaimer Alert */}
      <div className="p-4 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] rounded-lg flex gap-3 items-start">
        <AlertTriangle className="w-5 h-5 shrink-0" />
        <div>
          <h4 className="font-semibold text-xs uppercase font-mono">DEMONSTRATION ONLY PLATFORM</h4>
          <p className="text-[11px] text-zinc-400 leading-relaxed font-light mt-0.5">
            The secondary real asset matching market is simulated. Listed REITs/InvITs offer daily market-making liquidity on the NSE/BSE. Private SPV entries represent pre-arranged OTC matches hosted to showcase platform functionality during incubator pitches.
          </p>
        </div>
      </div>

      {/* Title */}
      <div className="border-b border-[#1A1A1A] pb-6">
        <h1 className="text-2xl md:text-3xl font-display font-medium">Secondary Matching Portal</h1>
        <p className="text-zinc-500 text-xs mt-1">Execute peer-to-peer matches, study order books, and trade fraction positions instantly.</p>
      </div>

      {/* Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: TRADE ENTRY PANEL */}
        <div className="lg:col-span-4 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-6">
          <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
            Match Trading Desk
          </h3>

          <form onSubmit={handlePlaceOrder} className="space-y-4">
            {/* Select Asset */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">Security to Trade</label>
              <select
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                className="w-full bg-[#050505] border border-[#1A1A1A] text-xs text-zinc-300 rounded p-2.5 font-mono focus:outline-none focus:border-[#D4AF37]/50"
              >
                {tradableAssets.map(a => (
                  <option key={a.id} value={a.id}>{a.ticker} — {a.name}</option>
                ))}
              </select>
            </div>

            {/* Toggle Buy/Sell */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#050505] rounded border border-[#1A1A1A]">
              <button
                type="button"
                onClick={() => setTradeType('BUY')}
                className={`py-2 text-xs font-mono font-bold rounded tracking-wider transition-all ${
                  tradeType === 'BUY' 
                    ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                BUY / BID
              </button>
              <button
                type="button"
                onClick={() => setTradeType('SELL')}
                className={`py-2 text-xs font-mono font-bold rounded tracking-wider transition-all ${
                  tradeType === 'SELL' 
                    ? 'bg-red-500/15 border border-red-500/30 text-red-400' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                SELL / ASK
              </button>
            </div>

            {/* Price input */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">Limit Price per unit (INR)</label>
              <input
                type="number"
                step="0.05"
                value={limitPrice || ''}
                onChange={(e) => setLimitPrice(parseFloat(e.target.value) || 0)}
                className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs font-mono text-white px-3 py-2.5 focus:outline-none rounded"
              />
            </div>

            {/* Quantity input */}
            <div className="space-y-2">
              <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">Quantity Units</label>
              <input
                type="number"
                min="1"
                value={quantity || ''}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                className="w-full bg-[#050505] border border-[#1A1A1A] focus:border-[#D4AF37]/50 text-xs font-mono text-white px-3 py-2.5 focus:outline-none rounded"
              />
            </div>

            {/* Total summary */}
            <div className="p-3.5 bg-[#050505] border border-[#1A1A1A] rounded font-mono text-[11px] flex justify-between">
              <span className="text-zinc-500">Contract Value Estimate:</span>
              <span className="text-white font-bold">{formatCurrency(limitPrice * quantity)}</span>
            </div>

            <button
              type="submit"
              className={`w-full py-3 text-black font-semibold text-xs tracking-wider uppercase rounded transition-all cursor-pointer ${
                tradeType === 'BUY'
                  ? 'bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-300'
                  : 'bg-gradient-to-r from-red-400 to-red-500 hover:from-red-300'
              }`}
            >
              Submit Limit {tradeType} Order
            </button>
          </form>

          {/* Toast-like action notification inside panel */}
          {feedbackMsg && (
            <div className="p-3 bg-[#050505] border border-[#1A1A1A] text-[11px] font-mono text-[#D4AF37] rounded flex gap-2 items-center animate-pulse">
              <Activity className="w-3.5 h-3.5 animate-spin" />
              <span>{feedbackMsg}</span>
            </div>
          )}
        </div>

        {/* MIDDLE COLUMN: ORDER BOOK SPREADS */}
        <div className="lg:col-span-4 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-4">
          <div className="pb-3 border-b border-[#1A1A1A] flex justify-between items-center">
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
              Order Book (DOM)
            </h3>
            <span className="text-[10px] text-zinc-500 font-mono">{selectedAsset.ticker}</span>
          </div>

          <div className="space-y-4">
            {/* SELL ASKS LADDER */}
            <div className="space-y-1">
              <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest text-right mb-1">ASKS / SELLS</div>
              {filteredAsks.slice(0, 3).reverse().map((ask, i) => (
                <div key={i} className="flex justify-between items-center text-xs font-mono p-1 bg-red-500/5 hover:bg-red-500/10 rounded">
                  <span className="text-red-400 font-semibold">₹{ask.price.toFixed(2)}</span>
                  <span className="text-zinc-400">{ask.quantity} units</span>
                  <span className="text-zinc-600 text-[10px]">{formatCurrency(ask.total)}</span>
                </div>
              ))}
            </div>

            {/* SPREAD INDICATOR */}
            <div className="py-2.5 border-y border-[#1A1A1A] text-center font-mono text-[10px] text-zinc-400 bg-black/20">
              Current Reference NAV: <span className="text-[#D4AF37] font-semibold">₹{selectedAsset.nav?.toFixed(2) || '100.00'}</span>
            </div>

            {/* BUY BIDS LADDER */}
            <div className="space-y-1">
              <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest text-right mb-1">BIDS / BUYS</div>
              {filteredBids.slice(0, 3).map((bid, i) => (
                <div key={i} className="flex justify-between items-center text-xs font-mono p-1 bg-emerald-500/5 hover:bg-emerald-500/10 rounded">
                  <span className="text-emerald-400 font-semibold">₹{bid.price.toFixed(2)}</span>
                  <span className="text-zinc-400">{bid.quantity} units</span>
                  <span className="text-zinc-600 text-[10px]">{formatCurrency(bid.total)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RECENT MATCHED TRADES */}
        <div className="lg:col-span-4 bg-[#0A0A0A] border border-[#1A1A1A] p-6 rounded space-y-4 h-full">
          <div className="pb-3 border-b border-[#1A1A1A] flex justify-between items-center">
            <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider">
              Matched Trades Tape
            </h3>
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {recentTrades.map((trd) => {
              const trdAsset = mockAssets.find(a => a.id === trd.assetId);
              return (
                <div key={trd.id} className="p-2.5 bg-black/40 border border-[#1A1A1A] rounded flex justify-between items-center text-xs font-mono">
                  <div>
                    <span className="text-zinc-300 font-sans block truncate max-w-[140px]">{trdAsset?.name || 'Asset'}</span>
                    <span className="text-[9px] text-zinc-600 block mt-0.5">{trd.time}</span>
                  </div>
                  <div className="text-right">
                    <span className={`font-semibold ${trd.type === 'BUY' ? 'text-emerald-400' : 'text-red-400'}`}>
                      ₹{trd.price.toFixed(2)}
                    </span>
                    <span className="text-zinc-500 text-[10px] block mt-0.5">{trd.quantity} units</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* LOWER SECTION: ACTIVE OPEN ORDERS */}
      <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded p-6">
        <h3 className="text-sm font-semibold uppercase font-mono text-zinc-400 tracking-wider pb-3 border-b border-[#1A1A1A]">
          My Active Pending Orders
        </h3>

        {myOpenOrders.length === 0 ? (
          <div className="text-center py-8 text-zinc-600 text-xs font-mono">
            No active outstanding limit orders. Submit bids or asks above.
          </div>
        ) : (
          <div className="space-y-2 mt-4 font-mono text-xs">
            {myOpenOrders.map((ord) => {
              const ordAsset = mockAssets.find(a => a.id === ord.assetId);
              return (
                <div key={ord.id} className="p-3 bg-black/40 border border-[#1A1A1A] rounded flex justify-between items-center hover:border-[#D4AF37]/30 transition-all">
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                      ord.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {ord.type}
                    </span>
                    <div>
                      <span className="text-white font-medium block">{ordAsset?.name}</span>
                      <span className="text-[10px] text-zinc-500 block mt-0.5">TIMESTAMP: {ord.timestamp} • STATUS: {ord.status}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-white font-bold">₹{ord.price.toFixed(2)}</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">{ord.quantity} units</div>
                    </div>
                    <button
                      onClick={() => handleCancelOrder(ord.id)}
                      className="p-2 text-zinc-500 hover:text-red-400 bg-[#111111] border border-[#222222] hover:border-[#333333] rounded transition-all cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}
