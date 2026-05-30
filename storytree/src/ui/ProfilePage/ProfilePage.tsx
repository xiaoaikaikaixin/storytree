import { Link } from 'react-router-dom'
import { useStoryStore } from '../../store/StoryStore'
import { TopNav } from '../components/TopNav/TopNav'
import styles from './ProfilePage.module.css'

export function ProfilePage() {
  const store = useStoryStore()
  const mine = Object.values(store.nodes).filter((n) => n.authorId === 'user_me')

  return (
    <div className="stContainer">
      <TopNav backTo="/" />

      <div className={styles.header}>
        <h2 className="stTitle">我的创作</h2>
        <p className="stSubtitle">无后端 demo：仅展示本次会话生成的分支</p>
      </div>

      {mine.length ? (
        <div className={styles.grid}>
          {mine.map((n) => (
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
      ) : (
        <div className={`${styles.empty} stPanel`}>
          还没有创作分支。去剧情树里点任意节点的「＋」开始续写。
        </div>
      )}
    </div>
  )
}

