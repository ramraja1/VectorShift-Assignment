import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const SimpleNodeA = ({ id }) => {
  const handles = [{ id:`${id}-in`, type:'target', position: Position.Left }, { id:`${id}-out`, type:'source', position: Position.Right }];
  return (
    <BaseNode title="Simple A" handles={handles}>
      <div>Demo node A</div>
    </BaseNode>
  );
};
