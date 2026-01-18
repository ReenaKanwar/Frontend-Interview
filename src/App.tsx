import { useState } from "react"
import { BlogList } from "@/component/BlogList"
import { BlogDetail } from "@/component/BlogDetail"
import { CreateBlogForm } from "@/component/CreateBlogForm"
import "./App.css"

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null)

  return (
    <div className="app-container">
      <div className="sidebar">
        <h1 className="sidebar-title">All Blogs</h1>

        <CreateBlogForm />

        <BlogList onSelect={setSelectedBlogId} />
      </div>

      <div className="content">
        <BlogDetail blogId={selectedBlogId} />
      </div>
    </div>
  )
}

export default App
