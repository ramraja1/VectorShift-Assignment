import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [type, setType] = useState(data?.outputType || 'Text');

  const handles = [{ id:`${id}-value`, type:'target', position: Position.Left }];

  return (
    <BaseNode title="Output" handles={handles}>
      <div className="field">
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div className="field">
        <label>Type</label>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option>Text</option>
          <option>Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
