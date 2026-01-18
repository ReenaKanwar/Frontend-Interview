import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createBlog } from "@/api/blogs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function CreateBlogForm() {
  const [open, setOpen] = useState(false)
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
      setOpen(false)
    },
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    mutation.mutate({
      title: data.get("title") as string,
      description: data.get("description") as string,
      content: data.get("content") as string,
      category: "General",
      date: new Date().toDateString(),
    })

    form.reset()
  }

  return (
    <div className="create-blog-wrapper">
      {/* New Blog Button */}
      <button
        onClick={() => setOpen(!open)}
        className="new-blog-btn create-blog-toggle"
      >
        New Blog ▾
      </button>

      {/* Form */}
      {open && (
        <form
          onSubmit={handleSubmit}
          className="create-blog-form"
        >
          <Input
            name="title"
            placeholder="Title"
            required
            className="create-blog-input"
          />

          <Input
            name="description"
            placeholder="Short description"
            required
            className="create-blog-input"
          />

          <Textarea
            name="content"
            placeholder="Blog content"
            required
            className="create-blog-textarea"
          />

          <Button
            type="submit"
            disabled={mutation.isPending}
            className="create-blog-submit"
          >
            {mutation.isPending ? "Creating..." : "Create Blog"}
          </Button>
        </form>
      )}
    </div>
  )
}
