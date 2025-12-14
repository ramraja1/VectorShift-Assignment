import React from 'react';
import BaseNode from './BaseNode';
import { Position } from 'reactflow';

export const SimpleNodeB = ({ id }) => {
  const handles = [{ id:`${id}-v`, type:'target', position: Position.Left }];
  return <BaseNode title="Simple B" handles={handles}><div>Demo B</div></BaseNode>;
};
