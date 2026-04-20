import Link from "next/link";
import "./appitem.css"
const AppItem = ({ app }) => {

    return (
        <li className="AppItem">
            <Link href={`/${app.app_id}`} className="AppEntryLink">
                <div className="Grid">
                    <div className="ImageContainer">
                        <div className="ImageWrapper">
                            <img
                                loading="lazy"
                                className=""
                                width={96}
                                height={96}
                                src={`/images${app?.icon.startsWith('/') ? app?.icon : `/${app?.icon}`}`}
                                alt={`${app.app_id}-icon`}
                            />
                        </div>
                    </div>
                    <div className="TextWrapper">
                        <h3>{app.name}{app.versions[0].version && <span className="xx-small"> v.{app.versions[0].version}</span>}</h3>
                        <div className="Small FadedText">
                            <p className="TextNowrap TextTruncate" id="appDeveloper">{app.developer}</p>
                            {/* <span className="TextNowrap xx-small TextTruncate vertical-align-middle">{app.size}</span> */}
                        </div>
                    </div>
                </div>
            </Link>
        </li>
    );
};

export default AppItem;
