import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronDown } from 'lucide-react';

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <header className="sticky top-0 z-50 px-4 lg:px-6 h-14 flex items-center bg-gray-900/80 backdrop-blur-sm">
        <Link href="#" className="flex items-center justify-center">
          <span className="text-lg font-bold font-headline">SMARTOPS</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="/login"
            className="text-sm font-medium hover:underline underline-offset-4"
          >
            Log In
          </Link>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="relative w-full h-[calc(100vh-3.5rem)] flex items-center justify-center">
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

          <div className="relative container px-4 md:px-6 text-center z-10 -mt-20">
             <p className="text-xl text-gray-300">
               SMARTOPS
            </p>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-white">
              Building Sustainable Infrastructure
            </h1>
            <div className="absolute bottom-20 left-1/2 -translate-x-1/2 animate-bounce">
              <ChevronDown className="h-8 w-8 text-white" />
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 items-start md:grid-cols-4 md:gap-12">
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                   <div className="w-8 h-8 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-cyan-400">
                      <path d="M21.56 11.23l-1.44-2.16c-.2-.3-.54-.47-.9-.47h-2.12l.7-2.1c.21-.64-.23-1.3-.87-1.51s-1.3.23-1.51.87l-1.3 3.9h-3.18l1.3-3.9c.21-.64-.23-1.3-.87-1.51s-1.3.23-1.51.87l-1.3 3.9H5.9c-.36 0-.7.17-.9.47L3.56 11.23c-.2.3-.23.69-.09.99l1.44 2.16c.2.3.54.47.9.47h2.12l-.7 2.1c-.21.64.23 1.3.87 1.51.15.05.3.07.45.07.5 0 .96-.34 1.06-.87l1.3-3.9h3.18l-1.3 3.9c-.21.64.23 1.3.87 1.51.15.05.3.07.45.07.5 0 .96-.34 1.06-.87l1.3-3.9h2.12c.36 0 .7-.17.9-.47l1.44-2.16c.14-.3.11-.69-.09-.99z"/>
                    </svg>
                   </div>
                </div>
                <h3 className="text-lg font-bold text-white">Relaasal Experiince</h3>
                <p className="text-sm text-gray-400">with enformations</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-orange-400">
                        <path d="M16 11V5h4v6h-4zm-6 0V3h4v8H10zm-6 0V7h4v4H4zM2 21h12V10H2v11zm18-3H16v-2h4v2zm-1-3h-2v-2h2v2z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">Cerohulsn in the</h3>
                <p className="text-sm text-gray-400">and Correrations</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                  <div className="w-8 h-8 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-orange-400">
                      <path d="M16.42 7.42c.98-.98 2.56-.98 3.54 0 .98.98.98 2.56 0 3.54l-3.54 3.54c-.98.98-2.56.98-3.54 0l-1.41-1.41c-.98-.98-.98-2.56 0-3.54l3.95-3.95zm-4.95-4.95c-2.73-2.73-7.17-2.73-9.9 0s-2.73 7.17 0 9.9l3.54 3.54c2.73 2.73 7.17 2.73 9.9 0l1.41-1.41c2.73-2.73 2.73-7.17 0-9.9l-4.95-4.95zM4.46 9.54c-1.17-1.17-1.17-3.07 0-4.24s3.07-1.17 4.24 0l4.95 4.95c1.17 1.17 1.17 3.07 0 4.24s-3.07 1.17-4.24 0l-4.95-4.95z"/>
                    </svg>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white">Responsible</h3>
                <p className="text-sm text-gray-400">Contrayoniet Is and Cervitoes</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="mb-4 rounded-full bg-primary/10 p-4">
                   <div className="w-8 h-8 flex items-center justify-center">
                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7 text-green-400">
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                    </svg>
                   </div>
                </div>
                <h3 className="text-lg font-bold text-white">Change</h3>
                <p className="text-sm text-gray-400">2856L</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
