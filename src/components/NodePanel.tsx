import * as THREE from "three";

type nodeData = {
  name: string;
  position: THREE.Vector3;
  description?: string;
  technologies?: string[];
  githubUrl?: string;
  imageUrl?: string;
};

type ProjectProps = {
  node: nodeData;
  onClose: () => void;
};

export default function ProjectPanel({ node, onClose }: ProjectProps) {
  return (
    <aside className="node-panel">
      <button className="panel-close" onClick={onClose}>
        Close
      </button>

      <h1>{node.name}</h1>

      {node.imageUrl && <img src={node.imageUrl} alt={node.name} />}

      <p>{node.description}</p>

      <div className="technologies">
        {node.technologies?.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      {node.githubUrl && (
        <a href={node.githubUrl} target="_blank" rel="noopener noreferrer">
          View GitHub Repository
        </a>
      )}
    </aside>
  );
}
