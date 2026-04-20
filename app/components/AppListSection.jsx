import Link from "next/link"
import AppItem from "./AppItem"

function AppListSection({ sectionApps }) {

    return (
        <div className="Section">
        <div className="AppListSectionContent">
            {sectionApps && <ul className="AppList">
            {sectionApps.map((app, index) =>
                <AppItem key={index} app={app} />
            )}
            </ul>}
        </div>
        </div>
    )
}

export default AppListSection