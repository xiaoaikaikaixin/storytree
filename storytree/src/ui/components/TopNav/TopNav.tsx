import { Link } from 'react-router-dom'
import { useStoryStore } from '../../../store/StoryStore'
import styles from './TopNav.module.css'

export function TopNav(props: { backTo?: string }) {
  const { story, tokenBalance } = useStoryStore()

  return (
    <header className={styles.bar}>
      <div className={styles.left}>
        <Link to={props.backTo ?? '/'} className={styles.brand}>
          <span className={styles.logo}>StoryTree</span>
          <span className={styles.story}>{story.title}</span>
        </Link>
      </div>
      <div className={styles.right}>
        <span className="stTag">余额 {tokenBalance} token</span>
        <Link to="/profile" className="stButton">
          我的创作
        </Link>
        <Link to="/recycle" className="stButton">
          回收站
        </Link>
        <Link to={`/tree/${story.storyId}`} className="stButton stButtonPrimary">
          进入剧情树 →
        </Link>
      </div>
    </header>
  )
}

