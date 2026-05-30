import { Link } from 'react-router-dom'
import { useStoryStore } from '../../store/StoryStore'
import { TopNav } from '../components/TopNav/TopNav'
import styles from './RecyclePage.module.css'

export function RecyclePage() {
  const store = useStoryStore()
  const dropped = Object.values(store.nodes).filter((n) => n.status === 'dropped')

  return (
    <div className="stContainer">
      <TopNav backTo="/" />

      <div className={styles.header}>
        <h2 className="stTitle">回收站</h2>
        <p className="stSubtitle">drop ≠ 删除；被重新发现可复活（demo 展示）</p>
      </div>

      <div className={styles.grid}>
        {dropped.map((n) => (
          <Link key={n.nodeId} to={`/node/${n.nodeId}`} className={styles.card}>
            <div className={styles.cardTitle}>{n.title}</div>
            <div className={styles.cardMeta}>
              <span>🔥 {n.likes}</span>
              <span>day {n.ageDays}</span>
            </div>
            <div className={styles.cardSynopsis}>{n.synopsis}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

