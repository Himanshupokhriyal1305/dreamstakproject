import MainSection from '../components/layout/MainSection';
import ImpactSection from '../components/ui/ImpactSection';
import AboutSection from '../components/ui/AboutSection';
import About from '../components/ui/About';
import ServicesSection from '../components/ui/ServicesSection';
import Services from '../components/ui/Services';
import CustomerCase from '@/components/ui/CustomerCase';
import OurClients from '@/components/ui/OurClients';
import Contact from '@/components/ui/Contact';
import Footer from '@/components/ui/Footer';
export default function HomePage() {

    return <main className="home-page">
        <div className="">

        <MainSection/>
        <ImpactSection/>
        <AboutSection/>
        <About/>
        <ServicesSection/>
        <Services/>
        <CustomerCase/>
        <OurClients/>
        <Contact/>
        <Footer/>

        </div>
    </main>;
}