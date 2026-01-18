import { BlogCard } from "./BlogCard"

type BlogListProps = {
  onSelect: (id: number) => void
}

export const BlogList = ({ onSelect }: BlogListProps) => {
  return (
    <div className="blog-list">
      <div onClick={() => onSelect(1)} className="blog-card">
        <BlogCard
          category="FINANCE"
          title="Future of Fintech"
          description="Exploring how AI and blockchain are reshaping financial services."
          date="Jan 11, 2026"
        />
      </div>

      <div onClick={() => onSelect(2)} className="blog-card">
        <BlogCard
          category="HEALTH"
          title="The Rise of Telemedicine"
          description="The impact of digital health and virtual care."
          date="Jan 05, 2026"
        />
      </div>

      <div onClick={() => onSelect(3)} className="blog-card">
        <BlogCard
          category="TRAVEL"
          title="Top Destinations for 2024"
          description="Discover the best travel spots for the upcoming year."
          date="Dec 30, 2025"
        />
      </div>
    </div>
  )
}
