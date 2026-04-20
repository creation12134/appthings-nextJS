"use server"
import firestore from "../../lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

export async function searchAction(searchQuery) {
  const modifiedSearchQuery = searchQuery.toLowerCase().split(' ').join('-');

  try {
    const appsQuery = query(collection(firestore, 'apps'),
      where('app_id', '>=', modifiedSearchQuery),
      where('app_id', '<=', modifiedSearchQuery + '\uf8ff')
    );
    const appsSnapshot = await getDocs(appsQuery);

    const gamesQuery = query(collection(firestore, 'games'),
      where('app_id', '>=', modifiedSearchQuery),
      where('app_id', '<=', modifiedSearchQuery + '\uf8ff')
    );
    const gamesSnapshot = await getDocs(gamesQuery);

    const searchResults = [];
    appsSnapshot.forEach((doc) => {
      searchResults.push(doc.data());
    });
    gamesSnapshot.forEach((doc) => {
      searchResults.push(doc.data());
    });

    return { data: searchResults };
  } catch (error) {
    return { error: error.message };
  }
}