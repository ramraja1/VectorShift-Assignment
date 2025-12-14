import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const LLMNode = ({ id, data }) => {
  // two left targets (system, prompt) and one source (response)
  const handles = [
    { id: `${id}-system`, type:'target', position: Position.Left, style: { top: 24 } },
    { id: `${id}-prompt`, type:'target', position: Position.Left, style: { top: 48 } },
    { id: `${id}-response`, type:'source', position: Position.Right, style: { top: 36 } },
  ];

  return (
    <BaseNode title="LLM" handles={handles}>
      <div style={{fontSize:12}}>
        <div style={{fontWeight:600}}>This is a LLM.</div>
        <div style={{marginTop:6}}>Use as a processing block.</div>
      </div>
    </BaseNode>
  );
};
