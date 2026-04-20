"use client"
import { useState } from 'react';

function DetailedMetadataContainer({ appName, version, size, developer, packageName, updatedAt, devWebsite, rAndroidVersions, sArch }) {
    const [isExpanded, setIsExpanded] = useState(true);

    const toggleMetadata = () => {
        setIsExpanded(!isExpanded);
    };

    return (
        <div className="DetailedMetadataContainer">
            <div className="-yMgW">
                <h2>Additional Information</h2>
                <div className="DetailedMetadataWrapper" style={{ maxHeight: isExpanded ? "" : "56px", overflow: "hidden" }}>
                    <div>
                        <div className="FadedText">
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Name</div>
                                <div>{appName}</div>
                            </div>
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Version</div>
                                <div>{version}</div>
                            </div>
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Size</div>
                                <div>{size}</div>
                            </div>
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Required Android Version</div>
                                <div>{rAndroidVersions}</div>
                            </div>
                            {sArch && sArch[0].length > 0 && <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Supported Architecture</div>
                                <div>{sArch.map(
                                    (item, index) => (
                                        <span key={index}>
                                            {item}
                                            {index !==
                                                sArch.length -
                                                1 && ", "}
                                        </span>
                                    )
                                )}{" devices."}</div>
                            </div>}
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Developer</div>
                                <div>{developer}</div>
                            </div>
                            {devWebsite.length > 0 && <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Developer Website</div>
                                <div><a target='_blank' href={devWebsite}>{devWebsite}</a></div>
                            </div>}
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Package Name</div>
                                <div>{packageName}</div>
                            </div>
                            <div className="DetailedMetadata">
                                <div className="DetailedMetadataItem">Last Updated At</div>
                                <div>{
                                    updatedAt &&
                                    new Date(updatedAt.seconds * 1000).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: '2-digit'
                                    })
                                }</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button className="reset-button ShowMetadataButton TextBtn" onClick={toggleMetadata}>
                <span className="TextSpan">{isExpanded ? "Show Less" : "Show More"}</span>
            </button>
        </div>
    )
}

export default DetailedMetadataContainer;