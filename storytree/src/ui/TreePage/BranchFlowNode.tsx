import { memo, useMemo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { useLocation, useNavigate } from 'react-router-dom'
import type { BranchNode } from '../../mock/story'
import styles from './TreePage.module.css'

type Data = { node: BranchNode }

export const BranchFlowNode = memo(function BranchFlowNode(
  props: NodeProps<Data>,
) {
  const location = useLocation()
  const navigate = useNavigate()
  const node = props.data.node

  const statusClass = useMemo(() => {
    if (node.status === 'dropped') return styles.nodeDropped
    if (node.status === 'endangered') return styles.nodeEndangered
    return styles.nodeAlive
  }, [node.status])

  return (
    <div className={`${styles.node} ${statusClass}`}>
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
      <button
        type="button"
        className={styles.nodeMain}
        onClick={() => navigate(`/node/${node.nodeId}`)}
      >
        <div className={styles.nodeTitle}>{node.title}</div>
        <div className={styles.nodeMeta}>
          <span className={styles.nodeLike}>🔥 {node.likes}</span>
          <span className={styles.nodeSmall}>
            {node.isFreeWindow ? `day ${node.ageDays} · 免费中` : `day ${node.ageDays} · 付费中`}
          </span>
        </div>
      </button>

      {node.status !== 'dropped' ? (
        <button
          type="button"
          className={styles.nodePlus}
          onClick={() =>
            navigate(`/create/${node.nodeId}`, {
              state: { backgroundLocation: location },
            })
          }
          aria-label="续写"
        >
          +
        </button>
      ) : null}
    </div>
  )
})
