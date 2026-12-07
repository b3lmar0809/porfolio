/**
 *App class
 *
 * @version 1.2.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { Hero } from './components/organisms/Hero/Hero';
import { Navbar } from './components/organisms/Navbar/Navbar';

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <section id="sobre-mi" style={{ minHeight: '100vh' }}>Sobre mí</section>
                <section id="proyectos" style={{ minHeight: '100vh' }}>Proyectos</section>
                <section id="stack" style={{ minHeight: '100vh' }}>Stack</section>
                <section id="contacto" style={{ minHeight: '100vh' }}>Contacto</section>
            </main>
        </>
    );
}

export default App;