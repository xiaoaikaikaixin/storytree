import { createContext, useContext, useMemo, useState } from 'react'
import type { BranchNode, GraphEdge, GraphNode, Story } from '../mock/story'
import {
  createBranchId,
  demoGraphEdges,
  demoGraphNodes,
  demoNodes,
  demoStory,
} from '../mock/story'

type Store = {
  story: Story
  tokenBalance: number
  nodes: Record<string, BranchNode>
  graphNodes: GraphNode[]
  graphEdges: GraphEdge[]
  unlockedNodeIds: Record<string, true>
  likeNode: (nodeId: string) => void
  unlockNode: (nodeId: string) => void
  spendTokens: (amount: number) => boolean
  publishBranch: (params: {
    parentId: string
    title: string
    synopsis: string
    prompt: string
  }) => string
}

const StoryStoreContext = createContext<Store | null>(null)

export function StoryStoreProvider(props: { children: React.ReactNode }) {
  const [tokenBalance, setTokenBalance] = useState(95)
  const [nodes, setNodes] = useState<Record<string, BranchNode>>(() =>
    Object.fromEntries(demoNodes.map((n) => [n.nodeId, n])),
  )
  const [graphNodes, setGraphNodes] = useState<GraphNode[]>(demoGraphNodes)
  const [graphEdges, setGraphEdges] = useState<GraphEdge[]>(demoGraphEdges)
  const [unlockedNodeIds, setUnlockedNodeIds] = useState<Record<string, true>>(
    {},
  )

  const store = useMemo<Store>(() => {
    return {
      story: demoStory,
      tokenBalance,
      nodes,
      graphNodes,
      graphEdges,
      unlockedNodeIds,
      likeNode: (nodeId) => {
        setNodes((prev) => {
          const node = prev[nodeId]
          if (!node) return prev
          return { ...prev, [nodeId]: { ...node, likes: node.likes + 1 } }
        })
      },
      unlockNode: (nodeId) => {
        setUnlockedNodeIds((prev) => ({ ...prev, [nodeId]: true }))
      },
      spendTokens: (amount) => {
        if (tokenBalance < amount) return false
        setTokenBalance((v) => v - amount)
        return true
      },
      publishBranch: ({ parentId, title, synopsis, prompt }) => {
        const nodeId = createBranchId()
        const parent = nodes[parentId]
        const depthX = (graphNodes.find((n) => n.id === parentId)?.position.x ??
          40) + 320
        const depthYBase =
          graphNodes.find((n) => n.id === parentId)?.position.y ?? 220
        const siblings = graphEdges.filter((e) => e.source === parentId).length
        const y = depthYBase + (siblings - 0.5) * 130

        const newNode: BranchNode = {
          nodeId,
          storyId: demoStory.storyId,
          parentId,
          title,
          synopsis,
          prompt,
          authorId: 'user_me',
          authorName: '我',
          derivedFrom: parent?.authorName,
          duration: 15,
          createdAt: Date.now(),
          ageDays: 0,
          isFreeWindow: true,
          unlockPrice: 1.9,
          likes: 0,
          impressions: 0,
          paidUnlocks: 0,
          isProtected: true,
          status: 'alive',
        }

        setNodes((prev) => ({ ...prev, [nodeId]: newNode }))
        setGraphNodes((prev) => [...prev, { id: nodeId, position: { x: depthX, y } }])
        setGraphEdges((prev) => [
          ...prev,
          { id: `e_${parentId}_${nodeId}`, source: parentId, target: nodeId },
        ])

        return nodeId
      },
    }
  }, [graphEdges, graphNodes, nodes, tokenBalance, unlockedNodeIds])

  return (
    <StoryStoreContext.Provider value={store}>
      {props.children}
    </StoryStoreContext.Provider>
  )
}

export function useStoryStore() {
  const ctx = useContext(StoryStoreContext)
  if (!ctx) throw new Error('StoryStoreProvider missing')
  return ctx
}

