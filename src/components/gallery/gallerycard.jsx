import { useNavigate } from "react-router-dom";

function GalleryCard({ image, title, subtitle, link }) {

    const navigate = useNavigate();

    return (
        <div 
            className="gallery-card"
            onClick={() => navigate(link)}
        >
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <p>{subtitle}</p>
            <span>→</span>
        </div>
    );
}

export default GalleryCard;