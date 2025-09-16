
'use server';

import {
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy,
  where,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Thread, Reply, Club, User } from '@/lib/community-data';

// ====== Thread Operations ======

export async function getThreads(): Promise<Thread[]> {
  const threadsCol = collection(db, 'threads');
  const threadSnapshot = await getDocs(query(threadsCol, orderBy('lastActivity', 'desc')));
  const threadList = threadSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Thread));
  return threadList;
}

export async function getThread(id: string): Promise<Thread | null> {
  const threadRef = doc(db, 'threads', id);
  const threadSnap = await getDoc(threadRef);
  if (threadSnap.exists()) {
    return { id: threadSnap.id, ...threadSnap.data() } as Thread;
  }
  return null;
}

export async function addThread(thread: Omit<Thread, 'id' | 'replies' | 'likes' | 'lastActivity'> & { lastActivity: number, author: User }): Promise<string> {
    const threadData = {
        ...thread,
        repliesCount: 0,
        likes: 0,
        likedBy: [],
    };
    const docRef = await addDoc(collection(db, 'threads'), threadData);
    return docRef.id;
}


export async function deleteThread(threadId: string): Promise<void> {
  const threadRef = doc(db, 'threads', threadId);
  
  // Also delete replies subcollection if it exists
  const repliesCol = collection(threadRef, 'replies');
  const repliesSnapshot = await getDocs(repliesCol);
  for (const replyDoc of repliesSnapshot.docs) {
    await deleteDoc(replyDoc.ref);
  }

  await deleteDoc(threadRef);
}


export async function toggleLikeThread(threadId: string, userId: string): Promise<number> {
    const threadRef = doc(db, 'threads', threadId);
    const threadSnap = await getDoc(threadRef);

    if (!threadSnap.exists()) {
        throw new Error("Thread not found");
    }

    const threadData = threadSnap.data() as Thread;
    const likedBy = threadData.likedBy || [];
    let newLikes;

    if (likedBy.includes(userId)) {
        // User is unliking
        await updateDoc(threadRef, {
            likes: (threadData.likes || 1) - 1,
            likedBy: arrayRemove(userId)
        });
        newLikes = (threadData.likes || 1) - 1;
    } else {
        // User is liking
        await updateDoc(threadRef, {
            likes: (threadData.likes || 0) + 1,
            likedBy: arrayUnion(userId)
        });
        newLikes = (threadData.likes || 0) + 1;
    }

    return newLikes;
}


// ====== Reply Operations ======

export async function getReplies(threadId: string): Promise<Reply[]> {
  const repliesCol = collection(db, 'threads', threadId, 'replies');
  const replySnapshot = await getDocs(query(repliesCol, orderBy('timestamp', 'asc')));
  const replyList = replySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Reply));
  return replyList;
}

export async function addReply(threadId: string, reply: Omit<Reply, 'id'>): Promise<string> {
  const repliesCol = collection(db, 'threads', threadId, 'replies');
  const docRef = await addDoc(repliesCol, reply);

  // Update thread lastActivity and repliesCount
  const threadRef = doc(db, 'threads', threadId);
  const threadSnap = await getDoc(threadRef);
   if (threadSnap.exists()) {
    const threadData = threadSnap.data();
    await updateDoc(threadRef, {
        lastActivity: Date.now(),
        repliesCount: (threadData.repliesCount || 0) + 1
    });
  }

  return docRef.id;
}


export async function deleteReply(threadId: string, replyId: string): Promise<void> {
  const replyRef = doc(db, 'threads', threadId, 'replies', replyId);
  await deleteDoc(replyRef);
  
  // Update thread repliesCount
  const threadRef = doc(db, 'threads', threadId);
  const threadSnap = await getDoc(threadRef);
   if (threadSnap.exists()) {
    const threadData = threadSnap.data();
    if (threadData.repliesCount && threadData.repliesCount > 0) {
        await updateDoc(threadRef, {
            repliesCount: threadData.repliesCount - 1
        });
    }
  }
}

// ====== Club Operations ======

export async function getClubs(): Promise<Club[]> {
    const clubsCol = collection(db, 'clubs');
    const clubSnapshot = await getDocs(query(clubsCol, orderBy('memberCount', 'desc')));
    const clubList = clubSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Club));
    return clubList;
}

export async function toggleClubMembership(clubId: string, userId: string): Promise<boolean> {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    let isJoined = false;

    if (!userSnap.exists()) {
        // If user document doesn't exist, create it and join the club
        await updateDoc(userRef, { joinedClubs: [clubId] }, { merge: true });
        isJoined = true;
    } else {
        const userData = userSnap.data();
        const joinedClubs: string[] = userData.joinedClubs || [];

        if (joinedClubs.includes(clubId)) {
            // Unfollow
            await updateDoc(userRef, { joinedClubs: arrayRemove(clubId) });
            isJoined = false;
        } else {
            // Join
            await updateDoc(userRef, { joinedClubs: arrayUnion(clubId) });
            isJoined = true;
        }
    }
    
    // Update member count on the club
    const clubRef = doc(db, 'clubs', clubId);
    const clubSnap = await getDoc(clubRef);
    if (clubSnap.exists()) {
        const clubData = clubSnap.data();
        const newMemberCount = (clubData.memberCount || 0) + (isJoined ? 1 : -1);
        await updateDoc(clubRef, { memberCount: newMemberCount < 0 ? 0 : newMemberCount });
    }


    return isJoined;
}

export async function getJoinedClubIds(userId: string): Promise<string[]> {
    if (!userId) return [];
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
        const userData = userSnap.data();
        return userData.joinedClubs || [];
    }

    return [];
}
