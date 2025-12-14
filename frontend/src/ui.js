// ui.js
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';

import { SimpleNodeA } from './nodes/SimpleNodeA';
import { SimpleNodeB } from './nodes/SimpleNodeB';
import { SimpleNodeC } from './nodes/SimpleNodeC';
import { SimpleNodeD } from './nodes/SimpleNodeD';
import { SimpleNodeE } from './nodes/SimpleNodeE';

import 'reactflow/dist/style.css';

const gridSize = 20;

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  simpleA: SimpleNodeA,
  simpleB: SimpleNodeB,
  simpleC: SimpleNodeC,
  simpleD: SimpleNodeD,
  simpleE: SimpleNodeE,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect
  } = useStore(selector, shallow);

  // ---- simple inline styles (human-written) ----
  const toolbarStyle = {
    display: 'flex',
    gap: '8px',
    padding: '10px',
    borderBottom: '1px solid #ddd',
    backgroundColor: '#f6f6f6'
  };

  const buttonStyle = {
    padding: '6px 12px',
    fontSize: '13px',
    border: '1px solid #ccc',
    backgroundColor: '#8ceeeeff',
    borderRadius: '4px',
    cursor: 'grab'
  };
  // --------------------------------------------

  const getInitNodeData = (nodeID, type) => {
    return { id: nodeID, nodeType: type };
  };

  const onDragStart = (e, nodeType) => {
    const data = JSON.stringify({ nodeType });
    e.dataTransfer.setData('application/reactflow', data);
    e.dataTransfer.effectAllowed = 'move';
  };

  const onDrop = useCallback((event) => {
    event.preventDefault();

    const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
    const data = event.dataTransfer.getData('application/reactflow');

    if (!data) return;

    const parsed = JSON.parse(data);
    const type = parsed.nodeType;
    if (!type) return;

    const position = reactFlowInstance.project({
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
    });

    const nodeID = getNodeID(type);

    addNode({
      id: nodeID,
      type,
      position,
      data: getInitNodeData(nodeID, type),
    });
  }, [reactFlowInstance, getNodeID, addNode]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <>
      {/* Toolbar */}
      <div style={toolbarStyle}>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'customInput')}>
          Input
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'llm')}>
          LLM
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'customOutput')}>
          Output
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'text')}>
          Text
        </button>

        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'simpleA')}>
          Node A
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'simpleB')}>
          Node B
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'simpleC')}>
          Node C
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'simpleD')}>
          Node D
        </button>
        <button style={buttonStyle} draggable onDragStart={(e) => onDragStart(e, 'simpleE')}>
          Node E
        </button>
      </div>

      {/* Canvas */}
      <div ref={reactFlowWrapper} style={{ width: '100vw', height: '70vh' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          snapGrid={[gridSize, gridSize]}
          connectionLineType="smoothstep"
        >
          <Background color="#aaa" gap={gridSize} />
          <Controls />
          <MiniMap />
        </ReactFlow>
      </div>
    </>
  );
};
