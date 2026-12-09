/**
 *App class
 *
 * @version 1.6.0 - 08 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { About } from './components/organisms/About/About';
import { Contact } from './components/organisms/Contact/Contact';
import { Footer } from './components/organisms/Footer/Footer';
import { Hero } from './components/organisms/Hero/Hero';
import { Navbar } from './components/organisms/Navbar/Navbar';
import { Projects } from './components/organisms/Projects/Projects';
import { Stack } from './components/organisms/Stack/Stack';

function App() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <Projects />
                <Stack />
                <Contact />
            </main>
            <Footer />
        </>
    );
}

export default App;