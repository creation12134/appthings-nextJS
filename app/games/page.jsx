export const revalidate = process.env.NODE_ENV === 'production' ? 3600 : 60

// import Nav from "../components/Nav";
import { fetchGames } from "../../server/actions/actions";
import SearchAppList from "../components/SearchAppList";

export const metadata = {
  title: "Modded Games APK for Android",
  description: "Download the latest and most popular modded APK games. Unlock premium features, unlimited resources, and enjoy ad-free experiences with our safe and easy-to-install game mods."
}

export default async function GamesPage() {
  const res = await fetchGames();
  const { data, error } = res
  return (
    <main className="main">
      {/*<Nav />*/}
      <div>
        <div className="SectionContent">
          <h1 className="H1" style={{ fontSize: "1.25rem", marginBottom: "12px" }}>Game Mods</h1>
          {error !== null ? <div>Something went wrong</div> : null}
          {data && data.length > 0 && <SearchAppList searchResArray={data} />}
        </div>
      </div>
    </main>
  );
}
