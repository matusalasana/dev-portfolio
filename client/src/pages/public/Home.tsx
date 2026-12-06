import Hero from "../../components/home/Hero"
import FeaturedProjects from "../../components/home/FeaturedProjects"
import Skills from "../../components/home/Skills"
import Experiences from "../../components/home/Experiences"
import Certifications from "../../components/home/Certifications"
import RecentBlogs from "../../components/home/RecentBlogs"
import Stats from "../../components/home/Stats"
import Services from "../../components/home/Services"
import CurrentlyWorking from "../../components/home/CurrentlyWorking"
import ContactCTA from "../../components/home/ContactCTA"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-content p-5 lg:p-10">
      <Hero />
      <FeaturedProjects />
      <Stats />
      <Services />
      <Skills />
      <Experiences />
      <Certifications />
      <RecentBlogs />
      <CurrentlyWorking />
      <ContactCTA />
    </div>
  );
}
