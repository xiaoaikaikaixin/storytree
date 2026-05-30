import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useStoryStore } from '../../store/StoryStore'
import { TopNav } from '../components/TopNav/TopNav'
import styles from './NodePage.module.css'

export function NodePage() {
  const { nodeId } = useParams()
  const store = useStoryStore()
  const node = nodeId ? store.nodes[nodeId] : undefined
  const location = useLocation()
  const navigate = useNavigate()
  const [toast, setToast] = useState<string | null>(null)

  const isUnlocked = useMemo(() => {
    if (!node) return false
    if (node.isFreeWindow) return true
    return Boolean(store.unlockedNodeIds[node.nodeId])
  }, [node, store.unlockedNodeIds])

  if (!node) return null

  return (
    <div className="stContainer">
      <TopNav backTo={`/tree/${node.storyId}`} />

      <div className={styles.header}>
        <div>
          <h2 className="stTitle">{node.title}</h2>
          <p className="stSubtitle">
            作者 {node.authorName} · day {node.ageDays} ·{' '}
            {node.isFreeWindow ? '免费中' : '付费中'}
          </p>
        </div>
        <div className={styles.headerActions}>
          <button
            type="button"
            className="stButton"
            onClick={() => {
              store.likeNode(node.nodeId)
              setToast('已 Like，节点点亮（动效可在 P0 加）')
              window.setTimeout(() => setToast(null), 1400)
            }}
          >
            ❤ Like {node.likes}
          </button>
          <button
            type="button"
            className="stButton stButtonPrimary"
            onClick={() =>
              navigate(`/create/${node.nodeId}`, {
                state: { backgroundLocation: location },
              })
            }
          >
            ✎ 在此续写
          </button>
        </div>
      </div>

      <div className={styles.content}>
        <section className={`${styles.synopsis} stPanel`}>
          <div className={styles.sectionTitle}>梗概（永远免费）</div>
          <div className={styles.synopsisText}>{node.synopsis}</div>
        </section>

        <section className={`${styles.video} stPanel`}>
          <div className={styles.sectionTitle}>视频</div>
          <div className={styles.videoBox}>
            {isUnlocked ? (
              node.videoUrl ? (
                <video
                  className={styles.videoEl}
                  src={node.videoUrl}
                  controls
                />
              ) : (
                <div className={styles.videoPlaceholder}>
                  <div className={styles.play}>▶</div>
                  <div className={styles.videoHint}>
                    demo 用预置 mp4：/public/assets/*.mp4
                  </div>
                </div>
              )
            ) : (
              <div className={styles.lockOverlay}>
                <div className={styles.lockTitle}>🔒 30 天免费期已过 · 解锁完整视频</div>
                <div className={styles.lockRow}>
                  <button
                    type="button"
                    className="stButton stButtonPrimary"
                    onClick={() => {
                      store.unlockNode(node.nodeId)
                      setToast(`¥${node.unlockPrice} 已支付：创作者 ¥1.5，平台 ¥0.4（mock）`)
                      window.setTimeout(() => setToast(null), 1800)
                    }}
                  >
                    付费解锁 ¥{node.unlockPrice} →
                  </button>
                  <button
                    type="button"
                    className="stButton"
                    onClick={() => navigate(`/tree/${node.storyId}`)}
                  >
                    返回剧情树
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {toast ? <div className={styles.toast}>{toast}</div> : null}
    </div>
  )
}

