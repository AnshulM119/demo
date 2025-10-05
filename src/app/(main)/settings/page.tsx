import { AppHeader } from '@/components/layout/header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ThemeToggle } from '@/components/theme-toggle';
import { Label } from '@/components/ui/label';

export default function SettingsPage() {
  return (
    <>
      <AppHeader title="Settings" />
      <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Application Settings</CardTitle>
                <CardDescription>Manage your application settings and preferences.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <Label htmlFor="theme" className="text-base">Theme</Label>
                    <p className="text-sm text-muted-foreground">Select your preferred color scheme.</p>
                 </div>
                 <ThemeToggle />
               </div>
               <div className="flex items-center justify-between rounded-lg border p-4">
                 <div>
                    <Label className="text-base">API Base URL</Label>
                    <p className="text-sm text-muted-foreground font-code">/api</p>
                 </div>
                 <p className="text-sm text-muted-foreground">Read-only</p>
               </div>
                <div className="rounded-lg border p-4">
                    <Label className="text-base">Accessibility</Label>
                    <p className="text-sm text-muted-foreground mt-1">This application is designed with accessibility in mind. Use Tab to navigate and Enter to interact with elements. All core functionality is keyboard-accessible.</p>
                </div>
            </CardContent>
        </Card>
      </main>
    </>
  );
}
