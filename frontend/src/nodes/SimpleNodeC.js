import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const SimpleNodeC = ({ id }) => {
  const handles = [{ id:`${id}-out`, type:'source', position: Position.Right }];
  return <BaseNode title="Simple C" handles={handles}><div>Demo C</div></BaseNode>;
};
