type BlogDetailProps = {
  blogId: number | null
}

export const BlogDetail = ({ blogId }: BlogDetailProps) => {
  if (!blogId) {
    return (
      <div className="blog-empty">
        <p>Select a blog from the left to view details</p>
      </div>
    )
  }

  return (
    <div className="blog-detail">
      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b"
        alt="Blog cover"
        className="blog-image"
      />

      {/* Content */}
      <div className="blog-detail-content">
        <h1 className="blog-detail-title">Future of Fintech</h1>

        <div className="blog-detail-meta">
          <span className="badge finance">Finance</span>
          <span className="badge tech">Tech</span>
          <span className="blog-date">January 11, 2026</span>
        </div>

        <p className="blog-detail-desc">
          Exploring how AI and blockchain are reshaping financial services.
        </p>

        <p className="blog-detail-text">
          In recent years, the financial industry has undergone significant
          transformations due to advancements in artificial intelligence and
          blockchain technology. These innovations are streamlining processes,
          enhancing security, and creating new opportunities.
        </p>

        <p className="blog-detail-text">
          AI is being used for automated trading, fraud detection, and
          personalized financial advice, while blockchain is revolutionizing
          payments, smart contracts, and digital currencies.
        </p>

        <p className="blog-detail-text">
          As we look ahead, the future of fintech promises even more disruptive
          innovations that will reshape the landscape of financial services.
        </p>
      </div>
    </div>
  )
}
