import { Route, Routes } from "react-router-dom"
import { CopyText } from "./components/LangText"
import { Shell } from "./components/Shell"
import { ComparePage } from "./pages/ComparePage"
import { HomePage } from "./pages/HomePage"
import { LoginPage } from "./pages/LoginPage"
import { RegisterPage } from "./pages/RegisterPage"
import { AdminPage } from "./pages/AdminPage"
import { LearnHomePage } from "./pages/LearnHomePage"
import { LearnInvitePage } from "./pages/LearnInvitePage"
import { LearnLessonPage } from "./pages/LearnLessonPage"
import { SavedPage } from "./pages/SavedPage"
import { SimulatePage } from "./pages/SimulatePage"
import { copy } from "./lib/copy"

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gia-lap" element={<SimulatePage />} />
        <Route path="/so-sanh" element={<ComparePage />} />
        <Route path="/kich-ban" element={<SavedPage />} />
        <Route path="/dang-nhap" element={<LoginPage />} />
        <Route path="/dang-ky" element={<RegisterPage />} />
        <Route path="/quan-tri" element={<AdminPage />} />
        <Route path="/hoc" element={<LearnHomePage />} />
        <Route path="/hoc/moi/:token" element={<LearnInvitePage />} />
        <Route path="/hoc/:lessonId" element={<LearnLessonPage />} />
        <Route
          path="*"
          element={
            <p className="page">
              <CopyText pair={copy.missingPage} />
            </p>
          }
        />
      </Routes>
    </Shell>
  )
}
