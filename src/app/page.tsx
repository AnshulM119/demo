import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { BarChart, BrainCircuit, HardDrive } from 'lucide-react';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <header className="sticky top-0 z-50 px-4 lg:px-6 h-16 flex items-center bg-gray-900/80 backdrop-blur-sm border-b border-gray-800">
        <div className="container flex items-center justify-between w-full">
            <Link href="#" className="flex items-center justify-center">
              <span className="text-lg font-bold font-headline">SMARTOPS</span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link
                href="/login"
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
              >
                Log In
              </Link>
              <Button asChild variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105">
                <Link href="/login">Get Started</Link>
              </Button>
            </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="relative w-full h-[calc(100vh-4rem)] flex items-center justify-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover object-bottom"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-transparent" />
           <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent" />

          <div className="relative container px-4 md:px-6 text-center z-10">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none font-headline text-white">
              AI-Powered Sustainability
            </h1>
             <div className="max-w-[700px] mx-auto mt-6 text-gray-200 md:text-lg">
              <p>Monitor, predict, and optimize your infrastructure projects for a greener future.</p>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-900">
          <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Key Features</h2>
            <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mt-4">
              Our platform provides the tools you need to achieve your sustainability goals.
            </p>
            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 lg:gap-12 mt-12">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <div className="w-8 h-8 flex items-center justify-center text-cyan-400">
                    <HardDrive className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">Real-time Monitoring</h3>
                <p className="text-sm text-gray-400">Live data from all your project sensors.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <div className="w-8 h-8 flex items-center justify-center text-orange-400">
                    <BrainCircuit className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">Predictive Analytics</h3>
                <p className="text-sm text-gray-400">Forecast trends and anticipate issues.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <div className="w-8 h-8 flex items-center justify-center text-green-400">
                    <BarChart className="w-7 h-7" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">KPI Reporting</h3>
                <p className="text-sm text-gray-400">Track progress towards sustainability goals.</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                   <div className="w-8 h-8 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-fuchsia-400">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                   </div>
                </div>
                <h3 className="text-lg font-bold text-white">Digital Twin</h3>
                <p className="text-sm text-gray-400">Interactive site map with live data.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
