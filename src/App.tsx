/**
 *App class
 *
 * @version 1.0.0 - 06 dic. 2026
 * @author Matias Belmar - mati.belmar0625@gmail.com
 * @since 1.0.0 - 06 dic. 2026
 *
 **/
import { STACK } from './data/stack';
import { PROJECTS } from './data/projects';
import { StackCard } from './components/molecules/StackCard/StackCard';
import { ProjectCard } from './components/molecules/ProjectCard/ProjectCard';
import { SocialLinks } from './components/molecules/SocialLinks/SocialLinks';
import { Navbar } from './components/organisms/Navbar/Navbar';

function App() {
    return (
        <>
        <Navbar />
        <main style={{ padding: 48, display: 'grid', gap: 40, maxWidth: 420 }}>
            <SocialLinks />
            <ProjectCard project={PROJECTS[0]} onView={(p) => alert(p.name)} />
            <StackCard category={STACK[0]} />
        </main>
        </>
    );
}

export default App;