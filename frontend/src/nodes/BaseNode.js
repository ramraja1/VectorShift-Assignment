import React from 'react';
import { Handle, Position } from 'reactflow';
import './nodeStyles.css';

export const BaseNode = ({ title, children, handles = [], style = {}, className = '' }) => {
  return (
    <div className={`base-node ${className}`} style={{ width: 240, padding: 10, borderRadius: 8, ...style }}>
      <div className="base-node-title">{title}</div>
      <div className="base-node-body">{children}</div>

      {handles.map((h, idx) => (
        <Handle
          key={idx}
          id={h.id}
          type={h.type}
          position={h.position}
          style={{ ...(h.style || {}), zIndex: 10 }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
