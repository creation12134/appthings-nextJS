import Link from "next/link";
import "./appcard.css"
const AppCard = ({ app }) => {

    return (
        <li className="AppCard">
            <Link href={`/${app.app_id}`} className="AppEntryLink">
                <div className="AppEntryLinkContainer grid">
                    <div className="ImageContainer">
                        <img
                            loading="lazy"
                            className=""
                            width={96}
                            height={96}
                            src={`/images${app?.icon.startsWith('/') ? app?.icon : `/${app?.icon}`}`}
                            alt={`${app.app_id}-icon`}
                        />
                        <h3>{app.name} <span className="xx-small">{app.versions[0].version}</span></h3>
                    </div>
                    <div className="TextWrapper">
                        <div className="Small FadedText">
                            {/*<div>{
                                app.updated_at &&
                                new Date(app.updated_at.seconds * 1000).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'short',
                                    day: '2-digit'
                                })
                            }</div>*/}
{/*                            <span>
                                {app.updated_at && (
                                    new Date(app.updated_at).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "short",
                                        day: "2-digit",
                                    })
                                )}
                            </span>*/}
                             {/*<span className="TextNowrap xx-small TextTruncate vertical-align-middle">{app.size}</span> */}
                             <p style={{textTransform: "capitalize"}} className="TextNowrap TextTruncate" id="appDesc">{app.meta.description}</p>
                        </div>
                    </div>
                </div>
            </Link>
        </li>
    );
};

export default AppCard;
