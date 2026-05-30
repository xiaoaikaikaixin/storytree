import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStoryStore } from '../../store/StoryStore'
import styles from './CreateBranchModal.module.css'

type Phase = 'editing' | 'generating' | 'preview'

export function CreateBranchModal() {
  const { parentId } = useParams()
  const store = useStoryStore()
  const navigate = useNavigate()
  const parent = parentId ? store.nodes[parentId] : undefined

  const [phase, setPhase] = useState<Phase>('editing')
  const [prompt, setPrompt] = useState(() => parent?.prompt ?? '')
  const [title, setTitle] = useState('她当众撕毁了那张支票（续写）')
  const [synopsis, setSynopsis] = useState('她深吸一口气，决定把所有真相摊开。')
  const [previewKey, setPreviewKey] = useState(1)
  const [toast, setToast] = useState<string | null>(null)

  const tokenEnough = useMemo(() => store.tokenBalance >= 5, [store.tokenBalance])

  if (!parentId || !parent) return null

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true">
      <div className={`${styles.modal} stPanel`}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>生成新分支</div>
          <button
            type="button"
            className={styles.close}
            onClick={() => navigate(-1)}
            aria-label="关闭"
          >
            ✕
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.parentLine}>
            接续自：{parent.synopsis}
          </div>

          <div className={styles.form}>
            <label className={styles.label}>
              分支标题
              <input
                className={styles.input}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>

            <label className={styles.label}>
              梗概（免费）
              <input
                className={styles.input}
                value={synopsis}
                onChange={(e) => setSynopsis(e.target.value)}
              />
            </label>

            <label className={styles.label}>
              提示词（已复制父分支，可直接修改）
              <textarea
                className={styles.textarea}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
            </label>

            <div className={styles.controlsRow}>
              <span className="stTag">风格：与父级一致</span>
              <span className="stTag">时长：15s</span>
              <span className="stTag">生成：5 token / 次（mock）</span>
            </div>
          </div>

          <div className={styles.preview}>
            <div className={styles.previewHead}>
              <div className={styles.previewTitle}>生成结果预览</div>
              {phase === 'preview' ? (
                <button
                  type="button"
                  className="stButton"
                  onClick={() => {
                    const ok = store.spendTokens(5)
                    if (!ok) {
                      setToast('token 不足')
                      window.setTimeout(() => setToast(null), 1400)
                      return
                    }
                    setPhase('generating')
                    window.setTimeout(() => {
                      setPreviewKey((k) => k + 1)
                      setPhase('preview')
                    }, 700)
                  }}
                >
                  🔀 Shuffle 换一版
                </button>
              ) : null}
            </div>

            <div className={styles.previewBox}>
              {phase === 'generating' ? (
                <div className={styles.loading}>生成中…（demo 可秒回 / 真生成一次作亮点）</div>
              ) : (
                <div className={styles.previewMock}>
                  <div className={styles.previewPlay}>▶</div>
                  <div className={styles.previewMeta}>preview #{previewKey}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button
            type="button"
            className="stButton"
            onClick={() => navigate(-1)}
          >
            取消
          </button>

          <button
            type="button"
            className="stButton stButtonPrimary"
            disabled={!tokenEnough || phase === 'generating'}
            onClick={() => {
              const ok = store.spendTokens(5)
              if (!ok) {
                setToast('token 不足')
                window.setTimeout(() => setToast(null), 1400)
                return
              }
              setPhase('generating')
              window.setTimeout(() => setPhase('preview'), 700)
            }}
          >
            生成 (5 token)
          </button>

          <button
            type="button"
            className="stButton stButtonPrimary"
            disabled={phase !== 'preview'}
            onClick={() => {
              const ok = window.confirm('确定将这个分支加入剧情树吗？')
              if (!ok) return
              const newId = store.publishBranch({ parentId, title, synopsis, prompt })
              navigate(`/node/${newId}`)
            }}
          >
            使用
          </button>
        </div>
      </div>

      {toast ? <div className={styles.toast}>{toast}</div> : null}
    </div>
  )
}

