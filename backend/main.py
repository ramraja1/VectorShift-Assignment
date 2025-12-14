from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
import collections

app = FastAPI()

# -------------- CORS FIX --------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],       # or ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# --------------------------------------

class Payload(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

@app.post("/pipelines/parse")
def parse(payload: Payload):
    nodes = payload.nodes or []
    edges = payload.edges or []
    num_nodes = len(nodes)
    num_edges = len(edges)

    # build adjacency from source -> target
    g = {n['id']: set() for n in nodes}
    for e in edges:
        s = e.get('source')
        t = e.get('target')
        if s in g:
            g[s].add(t)

    # Kahn's algorithm for cycle detection
    indeg = {u:0 for u in g}
    for u in g:
        for v in g[u]:
            if v in indeg:
                indeg[v] += 1

    q = collections.deque([u for u in indeg if indeg[u] == 0])
    seen = 0
    while q:
        u = q.popleft()
        seen += 1
        for v in g[u]:
            if v in indeg:
                indeg[v] -= 1
                if indeg[v] == 0:
                    q.append(v)

    is_dag = (seen == len(g))
    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}
