import "./Footer.css";

import logoImage from "../../assets/logo/logo.png";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">
                    <img src={logoImage} alt="Luma Coffee" />

                    <p>
                        Café de especialidad, pastelería artesanal y un
                        ambiente pensado para disfrutar cada momento.
                    </p>
                </div>

                <div className="footer-section">
                    <h4>Contacto</h4>

                    <p>📱 +54 9 261 111-2222</p>
                    <p>✉️ lumacoffee@gmail.com</p>
                    <p>📍 Mendoza, Argentina</p>
                </div>

                <div className="footer-section">
                    <h4>Redes</h4>

                    <a href="#">Instagram</a>
                    <a href="#">Facebook</a>
                    <a href="#">WhatsApp</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 Luma Coffee · Todos los derechos reservados.</p>
            </div>

        </footer>
    );
}

export default Footer;