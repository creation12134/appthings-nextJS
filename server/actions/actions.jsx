import firestore from '../../lib/firebase';
import { query, collection, getDocs, limit, where } from 'firebase/firestore';


export const fetchGames = async () => {
  try {
    const gamesQuery = query(collection(firestore, 'games'), limit(12));
    const gamesSnapshot = await getDocs(gamesQuery);
    if (!gamesSnapshot.empty) {
      const gamesData = gamesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      return { data: gamesData, lastGame: gamesSnapshot.docs[gamesSnapshot.docs.length - 1], error: null, };
    } else {
      return { data: null, error: "No Games Found" };
    }
  } catch (error) {
    console.error(error);
    return { data: null, error: "Could not fetch Games" };
  }
};


export const fetchApps = async () => {
  try {
    const appsQuery = query(collection(firestore, 'apps'), limit(12));
    const appsSnapshot = await getDocs(appsQuery);
    if (!appsSnapshot.empty) {
      const appsData = appsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      // setGameList(appsData);
      // setLastGame(appsSnapshot.docs[appsSnapshot.docs.length - 1]);
      return { data: appsData, lastGame: appsSnapshot.docs[appsSnapshot.docs.length - 1], error: null, };
    } else {
      return { data: null, error: "No Apps Found" };
    }
  } catch (error) {
    console.error(error);
    return { data: null, error: "Could not fetch Apps" };
  }
};




export const fetchMoreGames = async (lastGame) => {
  try {
    if (lastGame) {
      const moreGamesQuery = query(
        collection(firestore, 'games'),
        limit(12),
        startAfter(lastGame)
      );
      const moreGamesSnapshot = await getDocs(moreGamesQuery);
      if (!moreGamesSnapshot.empty) {
        const moreGamesData = moreGamesSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        // setGameList((prevGames) => [...prevGames, ...moreGamesData]);
        // setLastGame(moreGamesSnapshot.docs[moreGamesSnapshot.docs.length - 1]);
        return { data: [...prevGames, ...moreGamesData], lastGame: moreGamesSnapshot.docs[moreGamesSnapshot.docs.length - 1] };
      } else {
        // No more games available
      }
    } else {
      // No last game available
    }
  } catch (error) {
    console.error("Error fetching more data: ", error);
    // setGamesFetchError(error.message);
  }
};


export const fetchMoreApps = async (lastApp) => {
  try {
    if (lastApp) {
      const moreAppsQuery = query(
        collection(firestore, 'apps'),
        limit(12),
        startAfter(lastApp)
      );
      const moreAppsSnapshot = await getDocs(moreAppsQuery);
      if (!moreAppsSnapshot.empty) {
        const moreAppsData = moreAppsSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        // setGameList((prevGames) => [...prevGames, ...moreAppsData]);
        // setLastGame(moreAppsSnapshot.docs[moreAppsSnapshot.docs.length - 1]);
        return { data: [...prevGames, ...moreAppsData], lastApp: moreAppsSnapshot.docs[moreAppsSnapshot.docs.length - 1] };
      } else {
        // No more apps available
      }
    } else {
      // No last app available
    }
  } catch (error) {
    console.error("Error fetching more data: ", error);
    // setGamesFetchError(error.message);
  }
};


export async function fetchAppDetails(appName) {
  try {
    const appQuery = query(collection(firestore, "apps"), where("app_id", "==", appName));
    const appSnapshot = await getDocs(appQuery);

    if (!appSnapshot.empty) {
      return { data: appSnapshot.docs[0].data(), error: null };
    }

    const gameQuery = query(collection(firestore, "games"), where("app_id", "==", appName));
    const gameSnapshot = await getDocs(gameQuery);

    if (!gameSnapshot.empty) {
      return { data: gameSnapshot.docs[0].data(), error: null };
    }

    throw new Error("Nothing found");

  } catch (error) {
    console.log(error.code)
    if (error.code === 'unavailable') {
      // Handle network-related errors
      return { data: null, error: "Network error. Please check your internet connection." };
    } else {
      // Handle other types of errors
      return { data: null, error: error.message };
    }
  }
}





// export async function fetchWithTags(tags) {
//   try {
//     // Build the query for the "apps" collection
//     let appQuery = collection(firestore, "apps");
//     tags.forEach(tag => {
//       appQuery = query(appQuery, where("tags", "array-contains", tag));
//     });
//     const appSnapshot = await getDocs(appQuery);

//     let appResults = [];
//     appSnapshot.forEach(doc => {
//       appResults.push(doc.data());
//     });

//     // Build the query for the "games" collection
//     let gameQuery = collection(firestore, "games");
//     tags.forEach(tag => {
//       gameQuery = query(gameQuery, where("tags", "array-contains", tag));
//     });
//     const gameSnapshot = await getDocs(gameQuery);

//     let gameResults = [];
//     gameSnapshot.forEach(doc => {
//       gameResults.push(doc.data());
//     });

//     if (appResults.length === 0 && gameResults.length === 0) {
//       throw new Error("Nothing found");
//     }

//     return { data: { apps: appResults, games: gameResults }, error: null };

//   } catch (error) {
//     console.log(error.code);
//     if (error.code === 'unavailable') {
//       // Handle network-related errors
//       return { data: null, error: "Network error. Please check your internet connection." };
//     } else {
//       // Handle other types of errors
//       return { data: null, error: error.message };
//     }
//   }
// }

export async function fetchWithTags(tags, type) {
  try {
    let appResults = [];
    let gameResults = [];

    // Fetch from the "apps" collection if type is "app" or if type is not specified
    if (type === "app" || !type) {
      for (let tag of tags) {
        let appQuery = query(collection(firestore, "apps"), where("tags", "array-contains", tag));
        const appSnapshot = await getDocs(appQuery);
        appSnapshot.forEach(doc => {
          appResults.push(doc.data());
        });
      }

      // Remove duplicate entries from appResults
      let seenIds = new Set();
      appResults = appResults.filter(doc => {
        console.log(doc.app_id)
        if (seenIds.has(doc.app_id)) {
          return false;
        } else {
          seenIds.add(doc.app_id);
          return true;
        }
      });
    }

    // Fetch from the "games" collection if type is "game" or if type is not specified
    if (type === "game" || !type) {
      for (let tag of tags) {
        let gameQuery = query(collection(firestore, "games"), where("tags", "array-contains", tag));
        const gameSnapshot = await getDocs(gameQuery);
        gameSnapshot.forEach(doc => {
          gameResults.push(doc.data());
        });
      }

      // Remove duplicate entries from gameResults
      gameResults = gameResults.filter((value, index, self) =>
        index === self.findIndex((t) => (
          t.id === value.id
        ))
      );
    }

    if (appResults.length === 0 && gameResults.length === 0) {
      throw new Error("Nothing found");
    }

    return { data: { apps: appResults, games: gameResults }, error: null };

  } catch (error) {
    console.log(error.code);
    if (error.code === 'unavailable') {
      // Handle network-related errors
      return { data: null, error: "Network error. Please check your internet connection." };
    } else {
      // Handle other types of errors
      return { data: null, error: error.message };
    }
  }
}
