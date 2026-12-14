import FotoHero from '../pages/images/HeroImage.jpeg';
import firmaImag from '../pages/images/FirmaRgb.png'

export function Hero() {
    return (
        <section className="hero-section" id="home">
            <div className="hero-copy">
                <img src={firmaImag}>

                </img>
                <p className="eyebrow">Escritora uruguaya | Productora audiovisual | Fundadora y directora editorial de Marconi Publishing</p>
                <h1>SILVANA MARCONI</h1>
                <p className="hero-text">
                    Silvana Marconi es una escritora uruguaya cuya obra aborda la memoria, las experiencias humanas y las historias que necesitan ser contadas.
                </p>
                <p className="hero-text">
                    Es autora de <a href="#libros"><em>Sobreviví: Mi historia de violencia doméstica</em></a>, <a href="#libros"><em>Mi historia de amor con un ex prisionero de Guantánamo</em></a> y <a href="#libros"><em>Mi Soledad</em></a>.
                </p>
                <p className="hero-text">
                    Su primer libro trascendió fronteras y fue traducido al inglés, con la participación de estudiantes de Augusta University, y al italiano, por el escritor Frank Iodice.
                </p>
                <ul className="hero-translations" aria-label="Traducciones">
                    <li>🇬🇧 English</li>
                    <li>🇮🇹 Italiano</li>
                </ul>
                <p className="hero-text">
                    Es coproductora y protagonista del documental <a href="#documental"><em>Como un huracán</em></a>, dirigido por Ismael Krall, una producción audiovisual que reúne testimonios internacionales y aborda la violencia doméstica desde una perspectiva humana y testimonial.
                </p>
                <p className="hero-text">
                    Es fundadora y directora editorial de <a href="#editorial">Marconi Publishing</a>.
                </p>
                <p className="hero-text">
                    Su trabajo busca conectar literatura, memoria y compromiso social, dando visibilidad a historias que merecen ser escuchadas.
                </p>
                <div className="hero-actions">
                    <a href="#libros" className="button button-primary">
                        Ver libros
                    </a>
                    <a href="#contacto" className="button button-secondary">
                        Contacto
                    </a>
                </div>
            </div>
            <div className="hero-media">
                <img
                    src={FotoHero}
                    alt="Retrato editorial de la escritora"
                />
            </div>
        </section>
    )
}
