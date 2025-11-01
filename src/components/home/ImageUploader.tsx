'use client';

import Image from 'next/image';
import { UploadCloud, X } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import type { GalleryImage } from '@/lib/types';
import { nanoid } from 'nanoid';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


export default function ImageUploader() {
  const { toast } = useToast();
  const firestore = useFirestore();

  const galleryCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'galleryImages');
  }, [firestore]);

  const { data: images } = useCollection<GalleryImage>(galleryCollection);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !firestore) return;

    const imageFiles = Array.from(files).filter((file) =>
      ['image/jpeg', 'image/png'].includes(file.type)
    );

    if (imageFiles.length !== files.length) {
      toast({
        title: 'Invalid File Type',
        description: 'Only JPG and PNG images are allowed.',
        variant: 'destructive',
      });
    }

    imageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (event.target?.result && galleryCollection) {
          const newImage: Omit<GalleryImage, 'id'> = {
            url: event.target.result as string,
            createdAt: serverTimestamp(),
          };
          addDoc(galleryCollection, newImage).catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
              path: galleryCollection.path,
              operation: 'create',
              requestResourceData: newImage,
            });
            errorEmitter.emit('permission-error', permissionError);
          });
        } else {
          toast({
            title: 'Upload Error',
            description: 'There was a problem preparing your image.',
            variant: 'destructive',
          });
        }
      };
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
        toast({
          title: 'Upload Error',
          description: 'There was a problem uploading your images.',
          variant: 'destructive',
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (id: string) => {
    if (!firestore) return;
    const docRef = doc(firestore, 'galleryImages', id);
    deleteDoc(docRef).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="file-upload" className="sr-only">
          Choose images
        </label>
        <Input
          id="file-upload"
          type="file"
          accept="image/png, image/jpeg"
          multiple
          onChange={handleFileChange}
          className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
        />
      </div>

      {images && images.length > 0 && (
        <div className="grid grid-cols-2 gap-4">
          {images.map((img) => (
            <div key={img.id} className="relative group aspect-square rounded-md overflow-hidden border">
              <Image src={img.url} alt={`Upload preview`} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Button
                  variant="destructive"
                  size="icon"
                  onClick={() => removeImage(img.id)}
                  aria-label="Remove image"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
