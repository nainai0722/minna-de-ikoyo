import {
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs,
  doc,
  getDoc,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Spot } from '@/types';

const convertTimestamp = (timestamp: unknown): Date => {
  if (timestamp instanceof Timestamp) {
    return timestamp.toDate();
  }
  if (timestamp instanceof Date) {
    return timestamp;
  }
  return new Date();
};

export async function getPublicSpots(limitCount: number = 20): Promise<Spot[]> {
  const memosRef = collection(db, 'memos');
  const q = query(
    memosRef,
    where('isPublic', '==', true),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      userId: data.userId,
      userName: data.userName,
      title: data.title,
      blocks: data.blocks || [],
      isPublic: data.isPublic,
      prefecture: data.prefecture,
      district: data.district,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: data.updatedAt ? convertTimestamp(data.updatedAt) : undefined,
    } as Spot;
  });
}

export async function getSpotsByPrefecture(prefecture: string, limitCount: number = 20): Promise<Spot[]> {
  const memosRef = collection(db, 'memos');
  const q = query(
    memosRef,
    where('isPublic', '==', true),
    where('prefecture', '==', prefecture),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      userId: data.userId,
      userName: data.userName,
      title: data.title,
      blocks: data.blocks || [],
      isPublic: data.isPublic,
      prefecture: data.prefecture,
      district: data.district,
      createdAt: convertTimestamp(data.createdAt),
      updatedAt: data.updatedAt ? convertTimestamp(data.updatedAt) : undefined,
    } as Spot;
  });
}

export async function getSpotById(id: string): Promise<Spot | null> {
  const docRef = doc(db, 'memos', id);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    return null;
  }

  const data = docSnap.data();
  if (!data.isPublic) {
    return null;
  }

  return {
    id: docSnap.id,
    userId: data.userId,
    userName: data.userName,
    title: data.title,
    blocks: data.blocks || [],
    isPublic: data.isPublic,
    prefecture: data.prefecture,
    district: data.district,
    createdAt: convertTimestamp(data.createdAt),
    updatedAt: data.updatedAt ? convertTimestamp(data.updatedAt) : undefined,
  } as Spot;
}

export async function searchSpots(keyword: string, limitCount: number = 20): Promise<Spot[]> {
  // Firestoreは全文検索をネイティブサポートしないため、
  // クライアント側でフィルタリング（本番はAlgoliaなど推奨）
  const spots = await getPublicSpots(100);
  const lowerKeyword = keyword.toLowerCase();

  return spots
    .filter((spot) => {
      const titleMatch = spot.title.toLowerCase().includes(lowerKeyword);
      const blockMatch = spot.blocks.some(
        (block) =>
          block.text?.toLowerCase().includes(lowerKeyword) ||
          block.tags.some((tag) => tag.toLowerCase().includes(lowerKeyword))
      );
      return titleMatch || blockMatch;
    })
    .slice(0, limitCount);
}
