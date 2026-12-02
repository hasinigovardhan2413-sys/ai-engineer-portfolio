import {AboutSection} from '../components/AboutSection';
import {ContactSection} from '../components/ContactSection';
import {CoursesAchievementsSection} from '../components/CoursesAchievementsSection';
import {CredentialsSection} from '../components/CredentialsSection';
import {ExperienceSection} from '../components/ExperienceSection';
import {Footer} from '../components/Footer';
import {HeroSection} from '../components/HeroSection';
import {Navbar} from '../components/Navbar';
import {ProjectsSection} from '../components/ProjectsSection';
import {SkillsSection} from '../components/SkillsSection';

interface PublicPortfolioProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
}

export function PublicPortfolio({
  theme,
  onToggleTheme,
  onNavigate,
}: PublicPortfolioProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#060914] dark:text-slate-100 transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onNavigate={onNavigate}
      />

      <main id="main-content">
        {/* 1. Home */}
        <HeroSection theme={theme} onToggleTheme={onToggleTheme} />
        {/* 2. About Me */}
        <AboutSection />
        {/* 3. Technical Skills */}
        <SkillsSection />
        {/* 4. Projects */}
        <ProjectsSection />
        {/* 5. Internships */}
        <ExperienceSection />
        {/* 6. Certifications & 9. Education */}
        <CredentialsSection />
        {/* 7. Courses & 8. Achievements */}
        <CoursesAchievementsSection />
        {/* 10. Contact */}
        <ContactSection />
      </main>

      <Footer
        theme={theme}
        onToggleTheme={onToggleTheme}
        onNavigate={onNavigate}
      />
    </div>
  );
}
