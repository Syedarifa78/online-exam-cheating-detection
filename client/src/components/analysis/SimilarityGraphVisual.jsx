import { ForceGraph2D } from "react-force-graph";


function SimilarityGraphVisual({ edges }) {
  if (!edges || edges.length === 0) return null;

  const nodesMap = {};
  edges.forEach(e => {
    nodesMap[e.student_a] = { id: e.student_a };
    nodesMap[e.student_b] = { id: e.student_b };
  });

  const graphData = {
    nodes: Object.values(nodesMap),
    links: edges.map(e => ({
      source: e.student_a,
      target: e.student_b,
      value: e.similarity_score
    }))
  };

  return (
    <div style={{ height: "400px", border: "1px solid #ccc", marginTop: "20px" }}>
      <ForceGraph2D
        graphData={graphData}
        nodeAutoColorBy="id"
        linkWidth={link => link.value * 2}
        linkLabel={link => link.value.toFixed(2)}
      />
    </div>
  );
}

export default SimilarityGraphVisual;
