// Memberikan efek fade in ketika user scroll
import { useEffect, useRef } from "react";
import "./about.css";

import foto1 from "../../assets/foto1.webp";
import foto2 from "../../assets/foto2.jpg";
import foto4 from "../../assets/foto4.jpg";

function About() {

    const aboutRef = useRef(null);

    // useRef buat menandai section mana yang akan diambil
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            },
            {
                threshold: 0.2
            }
        );

        if (aboutRef.current) {
            observer.observe(aboutRef.current);
        }

        return () => {
            if (aboutRef.current) {
                observer.unobserve(aboutRef.current);
            }
        };

    }, []);


    return (
        <section 
            className="about hidden" 
            id="About"
            ref={aboutRef}
        >

            <div className="about-title">
                <h2>HELLO, I AM TORZO</h2>
            </div>

            <span>The Person Behind the Lens</span>

            <div className="about-content">

                <div className="about-gallery">
                    <img src={foto1} alt="Gallery 1" className="large" />
                    <img src={foto2} alt="Gallery 2" />
                    <img src={foto4} alt="Gallery 3" />
                </div>


                <div className="about-text">
                    <p>
                        Fotografi bukan hanya sekedar gambar.
                        Fotografi adalah suatu hal di mana terdapat rasa, kenangan,
                        hingga emosi hanya dalam satu gambar. Kenangan diciptakan dan
                        diingat kembali melalui momen yang ditangkap oleh kamera.
                        Lenswork.id hadir untuk menangkap momen tersebut dan
                        mengabadikannya menjadi sebuah cerita yang dapat dikenang.
                    </p>

                    <p>
                        Lenswork.id adalah tempat bagi semua orang untuk menangkap
                        dan menyalurkan ekspresi melalui foto dengan fotografer yang
                        dapat dipercaya. Karena setiap momen indah tidak selalu datang
                        dua kali, kami membantu menangkapnya agar dapat dikenang
                        selamanya dalam sebuah karya visual yang bermakna.
                    </p>
                </div>

            </div>

        </section>
    );
}

export default About;