import React, { useState } from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [type, setType] = useState(data?.inputType || 'Text');

  const handles = [{ id:`${id}-value`, type:'source', position: Position.Right }];

  return (
    <BaseNode title="Input" handles={handles}>
      <div className="field">
        <label>Name</label>
        <input value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div className="field">
        <label>Type</label>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option>Text</option>
          <option>File</option>
        </select>
      </div>
    </BaseNode>
  );
};
