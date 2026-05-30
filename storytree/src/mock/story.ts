export type BranchStatus = 'alive' | 'endangered' | 'dropped'

export type BranchNode = {
  nodeId: string
  storyId: string
  parentId: string | null
  title: string
  synopsis: string
  prompt: string
  authorId: string
  authorName: string
  derivedFrom?: string
  videoUrl?: string
  duration: number
  createdAt: number
  ageDays: number
  isFreeWindow: boolean
  unlockPrice: number
  likes: number
  impressions: number
  paidUnlocks: number
  isProtected: boolean
  status: BranchStatus
}

export type Story = {
  storyId: string
  title: string
  tagline: string
  rootNodeId: string
}

export type GraphNode = {
  id: string
  position: { x: number; y: number }
}

export type GraphEdge = {
  id: string
  source: string
  target: string
}

export const demoStory: Story = {
  storyId: 'story_001',
  title: '豪门弃妇的逆袭',
  tagline: '一个开放结局的起点 · 由集体审美与真实付费修剪进化',
  rootNodeId: 'node_root',
}

const roleBiblePrefix =
  '【角色圣经】女主：冷静强势；男主：豪门继承人；风格：夜间剧场星图；一致性：同脸同服饰同光线。\n'

export const demoNodes: BranchNode[] = [
  {
    nodeId: 'node_root',
    storyId: demoStory.storyId,
    parentId: null,
    title: '母片 Root',
    synopsis: '她当众撕毁了那张支票，全场哗然……',
    prompt: `${roleBiblePrefix}镜头：宴会厅，女主当众撕毁支票，众人愕然，慢推近景。`,
    authorId: 'platform',
    authorName: '平台',
    duration: 35,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 60,
    ageDays: 60,
    isFreeWindow: true,
    unlockPrice: 0,
    likes: 520,
    impressions: 12000,
    paidUnlocks: 0,
    isProtected: false,
    status: 'alive',
  },
  {
    nodeId: 'node_a',
    storyId: demoStory.storyId,
    parentId: 'node_root',
    title: '主线分支 A',
    synopsis: '她转身冷笑，豪门众人第一次开始害怕。',
    prompt: `${roleBiblePrefix}镜头：女主转身冷笑，灯光拉出冷金边缘，众人后退。`,
    authorId: 'user_a',
    authorName: '匿名创作者#12',
    duration: 22,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 12,
    ageDays: 12,
    isFreeWindow: true,
    unlockPrice: 1.9,
    likes: 134,
    impressions: 980,
    paidUnlocks: 21,
    isProtected: true,
    status: 'alive',
  },
  {
    nodeId: 'node_b',
    storyId: demoStory.storyId,
    parentId: 'node_root',
    title: '普通分支 B',
    synopsis: '她当场宣布离婚，所有人以为她疯了。',
    prompt: `${roleBiblePrefix}镜头：女主宣布离婚，镜头轻微手持，情绪拉满。`,
    authorId: 'user_b',
    authorName: '匿名创作者#42',
    duration: 20,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 9,
    ageDays: 9,
    isFreeWindow: true,
    unlockPrice: 1.9,
    likes: 87,
    impressions: 1200,
    paidUnlocks: 7,
    isProtected: true,
    status: 'alive',
  },
  {
    nodeId: 'node_c',
    storyId: demoStory.storyId,
    parentId: 'node_root',
    title: '濒危分支 C',
    synopsis: '她选择沉默离场，却在门口听到最残酷的真相。',
    prompt: `${roleBiblePrefix}镜头：女主背影离场，门口停住，听到窃窃私语，慢慢回头。`,
    authorId: 'user_c',
    authorName: '匿名创作者#07',
    duration: 18,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 25,
    ageDays: 25,
    isFreeWindow: true,
    unlockPrice: 1.9,
    likes: 23,
    impressions: 1100,
    paidUnlocks: 1,
    isProtected: false,
    status: 'endangered',
  },
  {
    nodeId: 'node_paid',
    storyId: demoStory.storyId,
    parentId: 'node_b',
    title: '付费期分支',
    synopsis: '她拿出录音笔，所有人的脸色都变了。',
    prompt: `${roleBiblePrefix}镜头：录音笔按下播放键，众人脸色瞬间苍白，定格。`,
    authorId: 'user_b',
    authorName: '匿名创作者#42',
    duration: 16,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 35,
    ageDays: 35,
    isFreeWindow: false,
    unlockPrice: 1.9,
    likes: 56,
    impressions: 1400,
    paidUnlocks: 18,
    isProtected: false,
    status: 'alive',
  },
  {
    nodeId: 'node_drop',
    storyId: demoStory.storyId,
    parentId: 'node_c',
    title: 'Dropped 分支',
    synopsis: '她在雨里等了一夜，最终决定彻底消失。',
    prompt: `${roleBiblePrefix}镜头：雨夜街头，女主独自站在路灯下，光晕收缩，转身离开。`,
    authorId: 'user_c',
    authorName: '匿名创作者#07',
    duration: 15,
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 50,
    ageDays: 50,
    isFreeWindow: false,
    unlockPrice: 1.9,
    likes: 3,
    impressions: 900,
    paidUnlocks: 0,
    isProtected: false,
    status: 'dropped',
  },
]

export const demoGraphNodes: GraphNode[] = [
  { id: 'node_root', position: { x: 40, y: 220 } },
  { id: 'node_a', position: { x: 360, y: 90 } },
  { id: 'node_b', position: { x: 360, y: 220 } },
  { id: 'node_c', position: { x: 360, y: 350 } },
  { id: 'node_paid', position: { x: 680, y: 220 } },
  { id: 'node_drop', position: { x: 680, y: 350 } },
]

export const demoGraphEdges: GraphEdge[] = [
  { id: 'e_root_a', source: 'node_root', target: 'node_a' },
  { id: 'e_root_b', source: 'node_root', target: 'node_b' },
  { id: 'e_root_c', source: 'node_root', target: 'node_c' },
  { id: 'e_b_paid', source: 'node_b', target: 'node_paid' },
  { id: 'e_c_drop', source: 'node_c', target: 'node_drop' },
]

export function createBranchId() {
  return `node_${Math.random().toString(16).slice(2, 10)}`
}

