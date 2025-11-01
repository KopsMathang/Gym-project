import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { GYM_NAME, OWNER_NAME, ADDRESS } from '@/lib/config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, MapPin } from 'lucide-react';

export default function AboutPage() {
  const ownerImage = PlaceHolderImages.find((img) => img.id === 'owner-bio');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <header className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">About {GYM_NAME}</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Building strength, confidence, and community.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Meet the Owner: {OWNER_NAME}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-muted-foreground">
                  {OWNER_NAME} started {GYM_NAME} to create a welcoming space where people of all fitness levels can achieve their goals. With years of experience in personal training and a deep passion for helping others, {OWNER_NAME} focuses on practical training, correct technique, and consistent support for every member.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To empower people to become the best versions of themselves through strength, health, and a supportive community.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    To build a fitness culture that inspires lifelong wellness and confidence in every member who walks through our doors.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <aside className="space-y-6">
            {ownerImage && (
              <Card className="overflow-hidden">
                <div className="aspect-square relative">
                  <Image
                    src={ownerImage.imageUrl}
                    alt={`Portrait of ${OWNER_NAME}`}
                    fill
                    className="object-cover"
                    data-ai-hint={ownerImage.imageHint}
                  />
                </div>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Visit Us</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-foreground">Open Hours</span>
                    <p>Mon – Sat, 05:00 – 21:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-foreground">Address</span>
                    <p>{ADDRESS}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
