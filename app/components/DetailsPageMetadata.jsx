import Link from "next/link"

function DetailsPageMetadata({ appName, image, developer, version, updatedAt }) {

    return (
        <div className="SearchAppListSectionContent">
            <div>
                <img src={`images/${image}`} alt="" />
            </div>
            <div>
                <h1>{appName}</h1>
                <span>v{version}</span>
            </div>
        </div>
    )
}

export default DetailsPageMetadata