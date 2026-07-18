import "./gallery.css";

import GalleryCard from "./gallerycard";
import foto1 from "../../assets/foto1.webp";
import foto2 from "../../assets/foto2.jpg";
import foto3 from "../../assets/foto3.webp";

function Gallery() {
    return (
        <section className= "gallery" id= "MyWork">

            <h2>SEE MY WORK</h2>

            <span>A Collection of Moments Worth Remembering</span>

            <div className="gallery-container">
                <GalleryCard
                    image={foto1}
                    title="Wedding"
                    subtitle="The Big Day"
                    link="/portfolio/wedding"
                />
                <GalleryCard
                    image={foto2}
                    title="Graduation"
                    subtitle="Express Yourself"
                    link="/portfolio/graduation"
                />
                <GalleryCard
                    image={foto3}
                    title="Yearbook"
                    subtitle="Friendship Never Ends"
                    link="/portfolio/yearbook"
                />

            </div>
            <button>SEE MORE GALLERIES</button>
        </section>
    );
}

export default Gallery;