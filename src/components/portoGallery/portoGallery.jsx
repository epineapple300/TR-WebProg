import "./portoGallery.css";
import { useEffect, useRef } from "react";

function PortfolioGallery({
  title,
  description,
  heroImage
}) {
  const portoRef= useRef(null);

    useEffect(() => {
        // Mengamati konten sudah ada di browser/belum
        const observer= new IntersectionObserver(
            ([entry])=> {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            },
            {
                threshold: 0.2
            }

        );
        if (portoRef.current) {
            observer.observe(portoRef.current);
        }
        return () => {
            if (portoRef.current) {
                observer.unobserve(portoRef.current);
            }
        };
    }, []);

  return (
    <>
      <section
        className= "portfolio-hero hidden"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
        ref= {portoRef}
      >
        <div className= "overlay">
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      <section className= "portfolio-gallery">
        {Array.from({ length: 9 }).map((_, index) => (
          <div className="photo-placeholder" key={index}>
            Photo {index + 1}
          </div>
        ))}
      </section>

      <button className="portoButton">
        SEE MORE PHOTOS
      </button>
    </>
  );
}

export default PortfolioGallery;