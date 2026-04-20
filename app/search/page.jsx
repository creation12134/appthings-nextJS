// import Nav from "../components/Nav";
import SearchRes from "../components/SearchRes";
import { Search } from "../components/Search";
import { SearchComponentLoader } from "../components/Search";
import { Suspense } from "react";
import "../components/searchpage.css"

export async function generateMetadata({ searchParams }) {
    if (searchParams.q) {
        const searchP = searchParams.q

        return {
            title: `Search Results for ${searchP}`,
        }
    }
}

const SearchPage = () => {
    return (
        <main className="main">
            {/*<Nav />*/}
            <div>
                <Suspense fallback={<SearchComponentLoader />}>
                    <Search />
                </Suspense>
                <Suspense fallback={<div className="SectionContent"><div>Searching</div></div>}>
                    <SearchRes />
                </Suspense>
            </div>
        </main>
    )
}


export default SearchPage