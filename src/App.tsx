import { BrowserRouter, Routes, Route } from "react-router-dom"
import NavLayout from "./Nav/NavLayout"
import ProjectsPage from "./Projects/page/ProjectsPage"
import BlogPage from "./Blog/page/BlogPage"
import AboutPage from "./About/page/AboutPage"
import ConnectPage from "./Connect/page/ConnectPage"

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route element={<NavLayout />}>
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/" element={<AboutPage />} />
          <Route path="/connect" element={<ConnectPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
