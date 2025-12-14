import React from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

export const SubmitButton = () => {
  const { nodes, edges } = useStore(s => ({ nodes: s.nodes, edges: s.edges }), shallow);

  const handleSubmit = async () => {
    try {
      const resp = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges })
      });
      if (!resp.ok) throw new Error('Network response not ok');
      const json = await resp.json();
      alert(`Nodes: ${json.num_nodes}\nEdges: ${json.num_edges}\nIs DAG: ${json.is_dag}`);
    } catch (err) {
      alert('Submit failed: ' + err.message);
    }
  };

  return (
    <div style={{display:'flex', justifyContent:'center', marginTop:18}}>
      <button className="submit-btn" onClick={handleSubmit}>Submit</button>
    </div>
  );
};
