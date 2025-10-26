"use client";

import React, { useEffect, useState } from 'react';

type Signal = {
  id: string;
  symbol: string;
  timeframe: string; // 240, 60, 30, 15
  title: string;
  entry: number | string;
  stop: number | string;
  takeProfits?: Array<number | string>;
  note?: string;
};

const signals: Signal[] = [
  {
    id: 'sig-001',
    symbol: 'NYMEX:CL1!',
    timeframe: '60',
    title: 'Short — FVG filled',
    entry: 68.95,
    stop: 69.35,
    takeProfits: [68.12, 67.88],
    note: '1H bearish wick rejection'
  },
  {
    id: 'sig-002',
    symbol: 'NYMEX:CL1!',
    timeframe: '15',
    title: 'Long counter-trend scalp',
    entry: 68.30,
    stop: 67.97,
    takeProfits: [68.75],
    note: '15m momentum reclaim near ascending FVG'
  }
];

export default function Page() {
  const [widgetLoaded, setWidgetLoaded] = useState(false);
  const [currentSymbol, setCurrentSymbol] = useState('NYMEX:CL1!');
  const [currentTF, setCurrentTF] = useState('60');
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);

  // Load TradingView script
  useEffect(() => {
    const id = 'tradingview-widget-script';
    if (document.getElementById(id)) {
      setWidgetLoaded(true);
      return;
    }
    const s = document.createElement('script');
    s.id = id;
    s.src = 'https://s3.tradingview.com/tv.js';
    s.async = true;
    s.onload = () => setWidgetLoaded(true);
    document.head.appendChild(s);
  }, []);

  // Render chart whenever selectedSignal changes
  useEffect(() => {
    if (!widgetLoaded) return;

    const symbolToUse = selectedSignal ? selectedSignal.symbol : currentSymbol;
    const tfToUse = selectedSignal ? selectedSignal.timeframe : currentTF;

    const timer = setTimeout(() => {
      const container = document.getElementById('tv_chart_container');
      if (!container) return;
      container.innerHTML = '';
      // @ts-ignore
      if (typeof (window as any).TradingView === 'undefined') return;
      // @ts-ignore
      new (window as any).TradingView.widget({
        autosize: true,
        symbol: symbolToUse,
        interval: tfToUse,
        timezone: 'Europe/London',
        theme: 'dark',
        style: '1',
        locale: 'en',
        toolbar_bg: '#17191b',
        enable_publishing: false,
        allow_symbol_change: true,
        hide_side_toolbar: false,
        withdateranges: true,
        details: true,
        container_id: 'tv_chart_container'
      });
    }, 120);

    return () => clearTimeout(timer);
  }, [widgetLoaded, selectedSignal, currentSymbol, currentTF]);

  return (
    <div style={{ padding: '20px', color: '#fff', backgroundColor: '#0f1113', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>OnlyWins Live Oil Signals</h1>
      <p style={{ color: '#9aa6a6', marginBottom: '20px' }}>Click a signal to load its symbol and timeframe on the chart.</p>

      <div style={{ display: 'flex', gap: 20 }}>
        {/* LEFT: Signals list */}
        <aside style={{ width: 360, background: '#17191b', padding: 16, borderRadius: 10, minHeight: 640 }}>
          <h3 style={{ marginBottom: 12 }}>Live Signals</h3>
          {signals.map(sig => (
            <div
              key={sig.id}
              onClick={() => setSelectedSignal(sig)}
              style={{
                padding: 12,
                marginBottom: 10,
                borderRadius: 8,
                cursor: 'pointer',
                background: selectedSignal?.id === sig.id ? '#52f0b2' : 'rgba(255,255,255,0.02)'
              }}
            >
              <div style={{ fontWeight: 700 }}>{sig.title}</div>
              <div style={{ fontSize: 12, color: '#9aa6a6' }}>{sig.symbol} • {sig.timeframe}m</div>
              <div style={{ fontSize: 12, color: '#9aa6a6' }}>Entry: {sig.entry} | Stop: {sig.stop}</div>
              {sig.takeProfits && <div style={{ fontSize: 12, color: '#9aa6a6' }}>TPs: {sig.takeProfits.join(' / ')}</div>}
            </div>
          ))}
        </aside>

        {/* RIGHT: TradingView chart */}
        <div id="tv_chart_container" style={{ flex: 1, height: 640, borderRadius: 8 }}></div>
      </div>
    </div>
  );
}
