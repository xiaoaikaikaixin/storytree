import { Link } from 'react-router-dom'
import { demoStory } from '../../mock/story'
import styles from './HomePage.module.css'

type HomeStoryCard = {
  title: string
  subtitle: string
  branches: number
  likes: number[]
  to: string
  theme: 'gold' | 'blue' | 'rose'
}

const hotStories: HomeStoryCard[] = [
  {
    title: '豪门弃妇的逆袭',
    subtitle: '一个开放结局的起点',
    branches: 23,
    likes: [134, 98, 87, 56],
    to: `/tree/${demoStory.storyId}`,
    theme: 'gold',
  },
  {
    title: '雨夜之后',
    subtitle: '一场误会，揭开了真相',
    branches: 19,
    likes: [112, 86, 72, 51],
    to: `/tree/${demoStory.storyId}`,
    theme: 'blue',
  },
  {
    title: '离婚后我成了顶流',
    subtitle: '她的命运，从撕碎开始',
    branches: 27,
    likes: [156, 103, 88, 63],
    to: `/tree/${demoStory.storyId}`,
    theme: 'rose',
  },
  {
    title: '真假千金迷局',
    subtitle: '每一步都暗藏伏笔',
    branches: 21,
    likes: [121, 89, 74, 52],
    to: `/tree/${demoStory.storyId}`,
    theme: 'gold',
  },
]

export function HomePage() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <Link to="/" className={styles.brandLink}>
            <span className={styles.logoMark} aria-hidden="true"></span>
            <span className={styles.logoText}>StoryTree</span>
          </Link>
        </div>

        <nav className={styles.nav}>
          <a className={styles.navItem} href="#">
            首页
          </a>
          <Link className={styles.navItem} to={`/tree/${demoStory.storyId}`}>
            剧情树
          </Link>
          <a className={styles.navItem} href="#rank">
            排行榜
          </a>
          <a className={styles.navItem} href="#create">
            创作中心
          </a>
          <Link className={styles.navItem} to="/profile">
            我的收藏
          </Link>
        </nav>

        <div className={styles.actions}>
          <button type="button" className={styles.iconBtn} aria-label="搜索">
            <span className={styles.icon}>⌕</span>
          </button>
          <button type="button" className={styles.iconBtn} aria-label="通知">
            <span className={styles.icon}>⦿</span>
          </button>
          <button type="button" className={styles.loginBtn}>
            登录 / 注册
          </button>
        </div>
      </header>

      <main className="stContainer">
        <section className={styles.hero}>
          <div className={`${styles.heroBanner} stPanel`}>
            <div className={styles.heroBackdrop} aria-hidden="true"></div>
            <div className={styles.heroCopy}>
              <h1 className={styles.heroTitle}>每一个选择，都是命运的分支</h1>
              <p className={styles.heroSub}>
                选择你的短剧宇宙，开启独一无二的故事之旅
              </p>
              <div className={styles.heroCtas}>
                <Link
                  className="stButton stButtonPrimary"
                  to={`/tree/${demoStory.storyId}`}
                >
                  进入剧情树 →
                </Link>
                <a className="stButton" href="#hot">
                  浏览热门短剧 →
                </a>
              </div>
            </div>
          </div>

          <aside className={`${styles.heroAside} stPanel`}>
            <div className={styles.asideTitle}>今日热门榜</div>
            <div className={styles.asideCard}>
              <div className={styles.asideBadge}>TOP 1</div>
              <div className={styles.asideName}>《豪门弃妇的逆袭》</div>
              <div className={styles.asideHint}>母片 + 多分支统一风格</div>
              <Link className="stButton stButtonPrimary" to={`/tree/${demoStory.storyId}`}>
                查看剧情树
              </Link>
            </div>
          </aside>
        </section>

        <section id="hot" className={styles.hot}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>热门短剧宇宙</h2>
            <a className={styles.sectionLink} href="#create">
              查看更多 →
            </a>
          </div>

          <div className={styles.storyRow}>
            {hotStories.map((s) => (
              <article
                key={s.title}
                className={`${styles.storyCard} stPanel`}
                data-theme={s.theme}
              >
                <div className={styles.storyPoster} aria-hidden="true"></div>
                <div className={styles.storyBody}>
                  <div className={styles.storyTitle}>《{s.title}》</div>
                  <div className={styles.storySub}>{s.subtitle}</div>
                  <div className={styles.storyStats}>
                    <span className="stTag">{s.branches} 个分支生长中</span>
                    <span className="stTag">统一角色圣经</span>
                  </div>
                  <Link className="stButton stButtonPrimary" to={s.to}>
                    进入剧情树 →
                  </Link>
                </div>

                <div className={styles.miniRow}>
                  {s.likes.map((n, idx) => (
                    <div key={idx} className={styles.miniTile}>
                      <div className={styles.miniThumb} aria-hidden="true"></div>
                      <div className={styles.miniLike}>🔥 {n}</div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.lower}>
          <div id="create" className={`${styles.block} stPanel`}>
            <div className={styles.blockTitle}>创作从这里开始</div>
            <div className={styles.blockSub}>
              复制父 prompt 微调衍生，保持人物一致与镜头连贯
            </div>
            <div className={styles.stepRow}>
              <div className={styles.stepItem}>
                <div className={styles.stepIcon} aria-hidden="true"></div>
                <div className={styles.stepText}>选择母片</div>
              </div>
              <div className={styles.stepItem}>
                <div className={styles.stepIcon} aria-hidden="true"></div>
                <div className={styles.stepText}>续写分支</div>
              </div>
              <div className={styles.stepItem}>
                <div className={styles.stepIcon} aria-hidden="true"></div>
                <div className={styles.stepText}>生成视频</div>
              </div>
              <div className={styles.stepItem}>
                <div className={styles.stepIcon} aria-hidden="true"></div>
                <div className={styles.stepText}>加入剧情树</div>
              </div>
            </div>

            <Link className="stButton stButtonPrimary" to={`/tree/${demoStory.storyId}`}>
              开始创作 →
            </Link>
          </div>

          <div className={`${styles.block} stPanel`}>
            <div className={styles.blockTitle}>剧情树实时动态</div>
            <div className={styles.blockSub}>用 like/付费修剪进化（demo 预置）</div>
            <div className={styles.sparkline} aria-hidden="true">
              <div className={styles.sparkGlow}></div>
            </div>
            <div className={styles.pills}>
              <span className="stTag">母片：Root</span>
              <span className="stTag">alive：亮</span>
              <span className="stTag">endangered：暗</span>
              <span className="stTag">dropped：回收站</span>
            </div>
          </div>

          <div id="rank" className={`${styles.block} stPanel`}>
            <div className={styles.blockTitle}>本周创作者榜</div>
            <ol className={styles.rankList}>
              <li className={styles.rankItem}>
                <span>1</span>
                <span>星图大师</span>
                <span className={styles.rankScore}>23.4k</span>
              </li>
              <li className={styles.rankItem}>
                <span>2</span>
                <span>故事收藏家</span>
                <span className={styles.rankScore}>18.7k</span>
              </li>
              <li className={styles.rankItem}>
                <span>3</span>
                <span>创作小天才</span>
                <span className={styles.rankScore}>15.2k</span>
              </li>
              <li className={styles.rankItem}>
                <span>4</span>
                <span>极夜叙事</span>
                <span className={styles.rankScore}>12.8k</span>
              </li>
              <li className={styles.rankItem}>
                <span>5</span>
                <span>匿名创作者#42</span>
                <span className={styles.rankScore}>11.3k</span>
              </li>
            </ol>
          </div>

          <div className={`${styles.block} stPanel`}>
            <div className={styles.blockTitle}>平台公告</div>
            <div className={styles.noticeList}>
              <div className={styles.noticeItem}>
                <div className={styles.noticeTitle}>全新剧情树星图组件上线</div>
                <div className={styles.noticeDate}>05-12</div>
              </div>
              <div className={styles.noticeItem}>
                <div className={styles.noticeTitle}>创作者激励计划开启</div>
                <div className={styles.noticeDate}>05-10</div>
              </div>
              <div className={styles.noticeItem}>
                <div className={styles.noticeTitle}>付费解锁分成说明更新</div>
                <div className={styles.noticeDate}>05-09</div>
              </div>
            </div>
            <Link className="stButton stButtonPrimary" to="/recycle">
              查看全部公告 →
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}
