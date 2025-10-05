import { AppHeader } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function MapPage() {
    const siteMapImage = PlaceHolderImages.find((img) => img.id === 'site-map');

  return (
    <>
      <AppHeader title="Digital Twin / Site Map" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Site Map</CardTitle>
                <CardDescription>An interactive map of your project site with live sensor data.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
                    {siteMapImage && (
                        <Image
                            src={siteMapImage.imageUrl}
                            alt={siteMapImage.description}
                            data-ai-hint={siteMapImage.imageHint}
                            fill
                            className="object-cover"
                        />
                    )}
                     <div className="absolute inset-0 bg-background/50 flex items-center justify-center">
                        <p className="text-foreground/80 bg-background/80 px-4 py-2 rounded-md">Map component coming soon</p>
                    </div>
                </div>
            </CardContent>
        </Card>
      </main>
    </>
  );
}
