import Image from "next/image";
import { FaStar } from "react-icons/fa6";
import { LuPlay, LuPlus } from "react-icons/lu";

const stories = [
  {
    name: "Ayesha Rahman",
    role: "Fintech founder",
    portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&h=560&fit=crop&crop=faces",
    alt: "Portrait photo used for a sample customer story",
    tone: "story-rose",
  },
  {
    name: "Daniel Carter",
    role: "Operations lead",
    portrait: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900&h=560&fit=crop&crop=faces",
    alt: "Portrait photo used for a sample customer story",
    tone: "story-blue",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section" aria-labelledby="testimonials-title">
      <div className="testimonials-side testimonials-videos">
        <div className="testimonials-heading">
          <div><p className="testimonials-eyebrow">CLIENT STORIES</p><h2 id="testimonials-title">Testimonials.</h2></div>
          <a className="testimonial-more" href="#reviews-title">More <LuPlus aria-hidden="true" /></a>
        </div>
        <div className="testimonial-video-list">
          {stories.map((story) => (
            <article className="testimonial-video" key={story.name}>
              <div className={`testimonial-video-frame ${story.tone}`}>
                <Image src={story.portrait} alt={story.alt} width={900} height={560} unoptimized />
                <span className="testimonial-play" aria-hidden="true"><LuPlay fill="currentColor" /></span>
                <span className="testimonial-video-label">SAMPLE VIDEO</span>
              </div>
              <div className="testimonial-video-caption"><span><strong>{story.name}</strong><small>{story.role}</small></span><span className="testimonial-video-type">Customer story</span></div>
            </article>
          ))}
        </div>
      </div>
      <aside className="testimonials-side testimonials-post" aria-labelledby="post-review-title">
        <div className="testimonial-review-samples">
          <article><div className="post-review-stars" aria-label="Five star rating">{Array.from({ length: 5 }, (_, i) => <FaStar aria-hidden="true" key={i} />)}</div><p>“Thoughtful team, clear communication, and a smooth launch from start to finish.”</p><small>— Sample client review</small></article>
          <article><div className="post-review-stars" aria-label="Five star rating">{Array.from({ length: 5 }, (_, i) => <FaStar aria-hidden="true" key={i} />)}</div><p>“They helped us find the right setup and made a complex project feel simple.”</p><small>— Sample client review</small></article>
        </div>
        <div className="post-review-card">
          <span className="google-g google-g-large" aria-hidden="true">G</span>
          <p className="testimonials-eyebrow">HAD A GOOD EXPERIENCE?</p>
          <h2 id="post-review-title">Post a review.</h2>
          <p className="post-review-copy">Your feedback helps us keep building better software, infrastructure, and support for every client.</p>
          <a className="post-review-link" href="https://www.google.com/maps/search/?api=1&query=BytNext" target="_blank" rel="noreferrer">Write a Google review <LuPlus aria-hidden="true" /></a>
          <small className="post-review-note">Opens Google Maps to find BytNext.</small>
        </div>
      </aside>
    </section>
  );
}
