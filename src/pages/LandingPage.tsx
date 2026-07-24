import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import WhyAppsFail from '@/components/WhyAppsFail';
import Solution from '@/components/Solution';
import FinancialTwin from '@/components/FinancialTwin';
import HealthScore from '@/components/HealthScore';
import MoneyLeak from '@/components/MoneyLeak';
import LifeSimulator from '@/components/LifeSimulator';
import Experts from '@/components/Experts';
import WhyTrustSahara from '@/components/WhyTrustSahara';
import WhyChoose from '@/components/WhyChoose';
import FinancialRoadmap from '@/components/FinancialRoadmap';
import Community from '@/components/Community';
import Security from '@/components/Security';
import FAQ from '@/components/FAQ';
import Pricing from '@/components/Pricing';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-ink-900 text-white">
      <Navbar />
      <main>
        <Hero />
        <WhyAppsFail />
        <Solution />
        <FinancialTwin />
        <HealthScore />
        <MoneyLeak />
        <LifeSimulator />
        <Experts />
        <WhyTrustSahara />
        <WhyChoose />
        <FinancialRoadmap />
        <Community />
        <Security />
        <FAQ />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
