'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { GalleryImage } from '@/lib/types';


export default function Slideshow() {
  const defaultImages = PlaceHolderImages.filter((img) => img.id.startsWith('slideshow-'));
  const firestore = useFirestore();

  const galleryQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'galleryImages'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: uploadedImages, loading } = useCollection<GalleryImage>(galleryQuery);

  const allImageUrls = [
      ...defaultImages.map(i => i.imageUrl),
      ...(uploadedImages ? uploadedImages.map(i => i.url) : [])
    ];
  
  const [index, setIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (allImageUrls.length <= 1) return;

    timerRef.current = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % allImageUrls.length);
    }, 3500);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [allImageUrls.length]);

  if (loading && allImageUrls.length === defaultImages.length) {
     return (
      <Card className="aspect-video w-full flex items-center justify-center bg-muted">
        <div className="text-center text-muted-foreground">
          <p className="font-semibold">Loading images...</p>
        </div>
      </Card>
    );
  }

  if (allImageUrls.length === 0) {
    return (
      <Card className="aspect-video w-full flex items-center justify-center bg-muted">
        <div className="text-center text-muted-foreground">
          <p className="font-semibold">Your Gym Slideshow</p>
          <p className="text-sm">Upload images in the gallery to see them here.</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="relative w-full aspect-video overflow-hidden rounded-lg shadow-lg">
      {allImageUrls.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt={`Slide ${i + 1}`}
          fill
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
          data-ai-hint={defaultImages[i]?.imageHint}
        />
      ))}
      <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 text-sm rounded-full backdrop-blur-sm">
        {index + 1} / {allImageUrls.length}
      </div>
    </div>
  );
}
