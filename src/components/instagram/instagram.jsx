import "./instagram.css";

import ig1 from "../../assets/foto1.webp";
import ig2 from "../../assets/foto2.jpg";
import ig3 from "../../assets/foto3.webp";
import ig4 from "../../assets/foto4.jpg";
import ig5 from "../../assets/foto5.jpg";
import ig6 from "../../assets/foto6.jpg";
import ig7 from "../../assets/foto7.jpg";
import ig8 from "../../assets/foto8.jpg";
import ig9 from "../../assets/foto9.jpg";


function Instagram() {

    const photos = [ig1, ig2, ig3, ig4, ig5, ig6, ig7, ig8, ig9];

    return (
        <section className="instagram">
            <h2>FOLLOW ME ON INSTAGRAM</h2>

            <p>LENSWORK.ID BY TORZONESTA</p>

            <div className= "instagram-card">
                <div className= "instagram-grid">
                    {photos.map((photo, index)=>(
                    <img
                        key={index}
                        src={photo}
                        alt="photos"
                    />
                    ))}
                </div>
            </div>

            <span class="arrows">
                <span>←</span>
                <span>→</span>
            </span>

            <div className= "instagram-content"> 
                <a href= "https://www.instagram.com/lenswork.id/" target="_blank" className="card">
                    <i className="fa-brands fa-instagram"></i>
                    <h3>INSTAGRAM</h3>
                    <button>@lenswork.id</button>
                </a>

                <a href= "https://wa.me/6285747750857" target="_blank" className="card">
                    <i className="fa-brands fa-whatsapp"></i>
                    <h3>CONTACT</h3>
                    <button>Whatsapp</button>
                </a>

                <a href= "#LoginPage" target="_blank" className="card">
                    <i className="fa-solid fa-calendar"></i>
                    <h3>BOOK YOURS</h3>
                    <button>Your Turn</button>
                </a>
            </div>

            {/* <div className= "Copyright">
                <p>All content Copyright &copy; 2026 Lenswork.id by Torzonesta</p>
            </div> */}
        </section>
    );
}

export default Instagram;