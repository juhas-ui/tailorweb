import React from 'react';

export function CuttingLayout({ fabricWidthInches, totalMeters, patternPieces, wastageMargin = 0.1 }) {
  const efficiency = Math.round((1 - wastageMargin) * 100);

  return (
    <div style={{ border: '1px solid #e0e0e0', borderRadius: '8px', padding: '16px', background: '#fafafa', marginTop: '16px' }}>
      <h4 style={{ margin: '0 0 8px 0' }}>✂️ Cutting Layout Efficiency</h4>
      <p style={{ fontSize: '13px', color: '#666', margin: '0 0 12px 0' }}>
        Layout efficiency: <strong>{efficiency}%</strong> on <strong>{fabricWidthInches}"</strong> roll width.
      </p>

      {/* Simulated Fabric Bolt Canvas */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '120px',
        background: '#e3ebd3',
        border: '2px dashed #8ba068',
        borderRadius: '6px',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        padding: '8px',
        boxSizing: 'border-box',
        overflow: 'hidden'
      }}>
        {patternPieces.map((piece, idx) => (
          <div key={idx} style={{
            background: '#ffffff',
            border: '1px solid #7a9350',
            borderRadius: '4px',
            padding: '4px 8px',
            fontSize: '11px',
            fontWeight: '600',
            color: '#415228',
            display: 'flex',
            alignItems: 'center',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
          }}>
            {piece}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#888', marginTop: '4px' }}>
        <span>0 m</span>
        <span>Fabric Length: {totalMeters} meters</span>
      </div>
    </div>
  );
}