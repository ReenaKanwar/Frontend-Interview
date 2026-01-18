type BlogCardProps = {
  category: string
  title: string
  description: string
  date: string
}

export const BlogCard = ({
  category,
  title,
  description,
  date,
}: BlogCardProps) => {
  return (
    <>
      <div className="blog-categories">
        <span className={`badge ${category.toLowerCase()}`}>
          {category}
        </span>
      </div>

      <h3 className="blog-title">{title}</h3>
      <p className="blog-desc">{description}</p>
      <p className="blog-date">{date}</p>
    </>
  )
}
