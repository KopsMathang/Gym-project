'use client';

import Link from 'next/link';

import Slideshow from '@/components/home/Slideshow';
import Reviews from '@/components/home/Reviews';
import MotivationalQuote from '@/components/home/MotivationalQuote';
import ImageUploader from '@/components/home/ImageUploader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-12">
        <Slideshow />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <Reviews />
            <MotivationalQuote />
          </div>

          <aside className="space-y-8">
            <Card className="bg-gradient-to-br from-primary to-blue-600 text-primary-foreground">
              <CardHeader>
                <CardTitle>Mindset Boost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  Small steps every day lead to big change.
                </p>
                <Button asChild variant="secondary" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/contact">Join Now</Link>
                </Button>
              </CardContent>
            </Card>

            {user?.isAdmin && (
              <Card>
                <CardHeader>
                  <CardTitle>Gallery Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm text-muted-foreground">
                    Upload JPG/PNG images to appear in the slideshow.
                  </p>
                  <ImageUploader />
                </CardContent>
              </Card>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
