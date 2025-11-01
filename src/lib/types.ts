import { FieldValue } from "firebase/firestore";

export type GalleryImage = {
  id: string;
  url: string;
  createdAt: FieldValue;
};
