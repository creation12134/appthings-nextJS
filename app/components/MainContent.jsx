import Link from "next/link";
import { fetchGames } from "@/server/actions/actions";
import { fetchApps } from "@/server/actions/actions";
import SearchAppList from "./SearchAppList";
import AppListSection from "./AppListSection";


export default async function MainContent() {
    const gRes = await fetchGames();
    const { data: gamesData, error: gamesError } = gRes;
    const res = await fetchApps();
    const { data, error } = res


    return (
        <div id="MainContent">
            <div className="Container">
                <div className="TextContent">
                    <div className="post-theme-dark">
                        <h1>ANMods</h1>
                        {/*<p>Find, Download Premium Android Apps and Game MODs</p>*/}
                    </div>
                </div>
                <div>
                    <div className="AppListHeader">
                    <h2 style={{ fontSize: "1.25rem", marginBottom: "12px" }}><Link href={`/games`}>Recenlty Updated Games</Link></h2>
                    {/* {sectionLink && <button className="reset-button">
                        <span className="">
                        <b>View All</b>
                        </span>
                    </button>} */}
                    </div>
                    {gamesData && gamesData.length > 0 && <AppListSection sectionApps={gamesData} />}
                    {gamesError !== null ? <div>Something went wrong</div> : null}
                </div>
                <div>
                    <div className="AppListHeader">
                    <h2 style={{ fontSize: "1.25rem", marginBottom: "12px" }}><Link href={`/apps`}>Recenlty Updated Apps</Link></h2>
                    {/* {sectionLink && <button className="reset-button">
                        <span className="">
                        <b>View All</b>
                        </span>
                    </button>} */}
                    </div>
                    {data && data.length > 0 && <AppListSection sectionName={"Recently Updated Apps"} sectionLink={"/apps"} sectionApps={data} />}
                    {error !== null ? <div>Something went wrong</div> : null}
                </div>
            </div>
        </div>
    );
}
