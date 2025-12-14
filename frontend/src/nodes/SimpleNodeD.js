import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const SimpleNodeD = ({ id }) => {
  return <BaseNode title="Simple D" handles={[]}><div>Just visual</div></BaseNode>;
};
