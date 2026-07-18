import "./philosophy.css";
import flower from "../../assets/flower.jpg";
// Memberikan efek fade in ketika user scroll
import { useEffect, useRef } from "react";

function Philosophy() {

    const philRef= useRef(null);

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
        if (philRef.current) {
            observer.observe(philRef.current);
        }
        return () => {
            if (philRef.current) {
                observer.unobserve(philRef.current);
            }
        };
    }, []);

    return (
        <section className= "philosophy hidden" id= "Philosophy" ref= {philRef}>
            <div className="philosophy-card">
                <div className="philosophy-image">
                    <img
                        src= {flower}
                        alt= "Photographer"
                    />
                </div>
                <div className= "philosophy-content">

                    <h2>OUR PHILOSOPHY</h2>

                    <span>RASA DALAM KISAH YANG DIABADIKAN</span>

                    <p>
                        Fotografi bukan hanya tentang mengambil gambar.
                        Kami percaya setiap momen memiliki cerita,
                        emosi, dan kenangan yang pantas dikenang
                        sepanjang waktu.
                    </p>

                    <p>
                        Setiap foto dibuat dengan perhatian terhadap
                        detail sehingga menghasilkan karya yang
                        hangat, natural, dan penuh makna untuk dijadikan kenangan
                        di kemudian hari.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Philosophy;