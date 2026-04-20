export const revalidate = process.env.NODE_ENV === 'production' ? 3600 : 60

// import Nav from "../components/Nav";
import { fetchApps } from "../../server/actions/actions";
import SearchAppList from "../components/SearchAppList";
import "../components/searchpage.css"



export const metadata = {
  title: "Android Mod APKs",
  description: "Download the latest Android mod APKs. Unlock premium features like unlimited money and enjoy enhanced app experiences with our safe and easy-to-install mods."
}

export default async function AppsPage() {
  const res = await fetchApps();
  const { data, error } = res
  return (
    <main className="main">
      {/*<Nav />*/}
      <div>
        <div className="SectionContent">
          <h1 className="H1" style={{ fontSize: "1.25rem", marginBottom: "12px" }}>Mod APKs</h1>
          {error !== null ? <div>Something went wrong</div> : null}
          {data && data.length > 0 && <SearchAppList searchResArray={data} />}
        </div>
      </div>
    </main>
  )
}
