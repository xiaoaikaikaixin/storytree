import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow'
import 'reactflow/dist/style.css'
import { useStoryStore } from '../../store/StoryStore'
import { TopNav } from '../components/TopNav/TopNav'
import { BranchFlowNode } from './BranchFlowNode'
import styles from './TreePage.module.css'

const nodeTypes = { branch: BranchFlowNode }

export function TreePage() {
  const { storyId } = useParams()
  const store = useStoryStore()

  const nodes = useMemo(() => {
    return store.graphNodes
      .map((n) => store.nodes[n.id])
      .filter(Boolean)
      .map((node) => {
        const g = store.graphNodes.find((x) => x.id === node.nodeId)
        return {
          id: node.nodeId,
          position: g?.position ?? { x: 0, y: 0 },
          type: 'branch',
          data: { node },
        }
      })
  }, [store.graphNodes, store.nodes])

  const edges = useMemo(() => {
    return store.graphEdges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      animated: e.source === store.story.rootNodeId,
      style: { stroke: 'rgba(120, 205, 255, 0.35)', strokeWidth: 2 },
    }))
  }, [store.graphEdges, store.story.rootNodeId])

  if (!storyId) return null

  return (
    <div className="stContainer">
      <TopNav backTo="/" />

      <div className={styles.header}>
        <div>
          <h2 className="stTitle">《{store.story.title}》剧情树</h2>
          <p className="stSubtitle">根在最左，向右生长；越往右剧情越深</p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className="stButton"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            回到顶端
          </button>
        </div>
      </div>

      <div className={`${styles.canvas} stPanel`}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.35}
          maxZoom={1.6}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="rgba(255,255,255,0.08)" gap={22} size={1} />
          <MiniMap
            nodeColor={(n) => {
              const branch = store.nodes[n.id]
              if (!branch) return '#5cc0ff'
              if (branch.status === 'dropped') return '#6b7280'
              if (branch.status === 'endangered') return '#ff7a45'
              return '#fbbf24'
            }}
            maskColor="rgba(0,0,0,0.35)"
          />
          <Controls />
        </ReactFlow>
      </div>

      <div className={styles.legend}>
        <span className="stTag">🟡 alive</span>
        <span className="stTag">🟠 endangered</span>
        <span className="stTag">⚪ dropped</span>
      </div>
    </div>
  )
}
