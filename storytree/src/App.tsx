import { Route, Routes, useLocation, type Location } from 'react-router-dom'
import { StoryStoreProvider } from './store/StoryStore'
import { CreateBranchModal } from './ui/CreateBranchModal/CreateBranchModal'
import { HomePage } from './ui/HomePage/HomePage'
import { NodePage } from './ui/NodePage/NodePage'
import { ProfilePage } from './ui/ProfilePage/ProfilePage'
import { RecyclePage } from './ui/RecyclePage/RecyclePage'
import { TreePage } from './ui/TreePage/TreePage'
import './App.css'

export default function App() {
  const location = useLocation()
  const backgroundLocation = location.state?.backgroundLocation as
    | Location
    | undefined

  return (
    <StoryStoreProvider>
      <Routes location={backgroundLocation ?? location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/tree/:storyId" element={<TreePage />} />
        <Route path="/node/:nodeId" element={<NodePage />} />
        <Route path="/create/:parentId" element={<CreateBranchModal />} />
        <Route path="/recycle" element={<RecyclePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>

      {backgroundLocation ? (
        <Routes>
          <Route path="/create/:parentId" element={<CreateBranchModal />} />
        </Routes>
      ) : null}
    </StoryStoreProvider>
  )
}
