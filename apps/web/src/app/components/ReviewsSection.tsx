import Image from "next/image";
import { FaStar } from "react-icons/fa6";
import { LuPlus } from "react-icons/lu";

const reviews = [
  {
    name: "Ayesha Rahman",
    role: "Founder, fintech startup",
    portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces",
    review: "The team understood what we were trying to build and helped us turn it into a product we could confidently launch.",
  },
  {
    name: "Daniel Carter",
    role: "Operations lead",
    portrait: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160&h=160&fit=crop&crop=faces",
    review: "Clear communication, thoughtful engineering, and a reliable infrastructure setup. Everything felt well considered.",
  },
  {
    name: "Nusrat Jahan",
    role: "Product manager",
    portrait: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=160&h=160&fit=crop&crop=faces",
    review: "BytNext made a complex project feel manageable. We always knew what was happening and what came next.",
  },
  {
    name: "Oliver Bennett",
    role: "Business owner",
    portrait: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=160&h=160&fit=crop&crop=faces",
    review: "A responsive team that helped us choose the right solution and get it running smoothly for our business.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="reviews-eyebrow">GOOGLE REVIEWS / SAMPLE PREVIEW</p>
          <h2 id="reviews-title">Good work.<br />Good words.</h2>
        </div>
        <p className="reviews-description">A preview of the kind of partnership we aim to build, from the first conversation to the final deployment.</p>
      </div>
      <div className="reviews-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="review-card-top"><span className="review-google"><span className="google-g" aria-hidden="true">G</span> Google</span><span className="review-sample">SAMPLE</span></div>
            <div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <FaStar aria-hidden="true" key={i} />)}<span>5.0</span></div>
            <p className="review-quote">“{review.review}”</p>
            <div className="reviewer">
              <Image className="reviewer-portrait" src={review.portrait} alt={`${review.name} portrait`} width={48} height={48} unoptimized />
              <span><strong>{review.name}</strong><small>{review.role}</small></span>
            </div>
          </article>
        ))}
      </div>
      <a className="reviews-more" href="https://www.google.com/search?q=BytNext+Google+reviews" target="_blank" rel="noreferrer">View more <LuPlus aria-hidden="true" /></a>
    </section>
  );
}
