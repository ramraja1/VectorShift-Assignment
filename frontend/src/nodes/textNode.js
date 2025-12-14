import React, { useState, useEffect, useRef } from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const [vars, setVars] = useState([]);
  const taRef = useRef();

  useEffect(() => {
    const re = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;
    const found = new Set();
    let m;
    while ((m = re.exec(text)) !== null) {
      found.add(m[1]);
    }
    setVars([...found]);
  }, [text]);

  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 300) + 'px';
  }, [text]);

  const handles = [
    ...vars.map((v, idx) => ({
      id: `${id}-${v}`,
      type: 'target',
      position: Position.Left,
      style: { top: 50 + idx * 20 }
    })),
    {
      id: `${id}-output`,
      type: 'source',
      position: Position.Right,
      style: { top: 60 }
    }
  ];

  return (
    <BaseNode title="Text" handles={handles} style={{ width: 280 }}>
      <textarea
        ref={taRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="textnode-textarea"
        placeholder="{{input}}"
        style={{
          width: '100%',
          resize: 'none',
          border: '1px solid #ccc',
          padding: 8,
          borderRadius: 4
        }}
      />
    </BaseNode>
  );
};
