import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const SimpleNodeE = ({ id }) => {
  const handles = [{ id:`${id}-left`, type:'target', position: Position.Left, style:{top:20} }, { id:`${id}-right`, type:'source', position: Position.Right, style:{top:20} }];
  return <BaseNode title="Simple E" handles={handles}><div>Demo E</div></BaseNode>;
};
