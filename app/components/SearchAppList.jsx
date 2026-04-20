import Link from "next/link"
import "../components/searchpage.css"

function SearchAppList({ searchResArray }) {

    const appNameStyle = {
        paddingTop: "12px",
        marginBottom: "2px",
    };

    const partitionArray = (arr, partitionSize) => {
        const partitionedArray = [];
        for (let i = 0; i < arr.length; i += partitionSize) {
            partitionedArray.push(arr.slice(i, i + partitionSize));
        }
        return partitionedArray;
    };

    const renderApps = (apps) => {
        return apps.map((app, index) => (
            <li key={index}>
                <Link href={`/${app.app_id}`}>
                    <div className="IconImageContainer">
                        <img
                            className=""
                            width={96}
                            height={96}
                            src={`/images${app?.icon.startsWith('/') ? app?.icon : `/${app?.icon}`}`}
                            alt={`${app.app_id}-icon`}
                        />
                    </div>
                    <h3 className="TextTruncate" style={appNameStyle}>{app.name}</h3>
                    <p className="Small FadedText">{app.developer}</p>
                </Link>
            </li>
        ));
    };

    return (
        <div className="Section">
            <div className="SearchAppListSectionContent">
                {searchResArray && (
                    partitionArray(searchResArray, 8).map((pArray, index) => (
                        <div key={index} className="SearchAppGroup">
                            <ul className="AppList">{renderApps(pArray)}</ul>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default SearchAppList