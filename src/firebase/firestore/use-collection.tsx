'use client';
import { useEffect, useState, useRef, useMemo } from 'react';
import {
  onSnapshot,
  query,
  where,
  limit,
  orderBy,
  startAt,
  startAfter,
  endAt,
  endBefore,
  doc,
  getDoc,
  getDocs,
  collection,
  type DocumentData,
  type CollectionReference,
  type Query,
  type QueryConstraint,
} from 'firebase/firestore';
import { useAuth, useFirestore } from '../provider';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

type QueryOptions = {
  constraints?: QueryConstraint[];
};

export function useCollection<T>(
  ref: CollectionReference | Query | null,
  options?: QueryOptions
) {
  const [data, setData] = useState<T[]>();
  const [loading, setLoading] = useState<boolean>(true);

  const constraints = options?.constraints || [];

  useEffect(() => {
    if (!ref) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        setLoading(true);
        const docs = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as T[];
        setData(docs);
        setLoading(false);
      },
      async (serverError) => {
        const permissionError = new FirestorePermissionError({
          path: ref.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [ref]);

  return { data, loading };
}
