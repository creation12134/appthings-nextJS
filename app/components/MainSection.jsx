import Link from "next/link";
import React, { Suspense } from "react"
import DetailedMetadataContainer from "./DetailedMetadataContainer";
import ScreenshotCarousel from "./ScreenshotCarousel";
import HorzAppItemListPlaceholder from "./HorzAppItemListPlaceholder";
import GamesLike from "./GamesLike";
import ShareAction from "./ShareAction";
import { serialize } from 'next-mdx-remote/serialize';
import { MDXRemote } from 'next-mdx-remote/rsc'


export const revalidate = "60"


function DetailsPageMetadata({ appName, icon, version, updatedAt }) {
  return (
    <div className="Section0SectionContent">
      <div className="MetadataDivAppIcon">
        <img
          src={`/images${icon.startsWith('/') ? icon : `/${icon}`}`}
          alt={`${appName} icon`}
        />
      </div>
      <div>
        <h1 style={{ marginTop: "16px", marginBottom: "4px" }} className="H1">{appName}</h1>
        <span className="Small">Updated: {
          updatedAt &&
          new Date(updatedAt.seconds * 1000).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: '2-digit'
          })
        }</span>
      </div>
    </div>
  )
}


const renderDescription = (description) => {
  let result = [];
  let listItems = [];
  let inList = false;
  let headings = [];

  // Function to hyphenate the heading text
  const hyphenate = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // Function to handle bold text
  const renderBoldText = (text) => {
    const boldPattern = /(\*\*|__)(.*?)\1/g;
    const parts = [];
    let lastIndex = 0;
    
    text.replace(boldPattern, (match, p1, p2, offset) => {
      parts.push(text.substring(lastIndex, offset));
      parts.push(React.createElement("b", { key: `bold-${offset}` }, p2));
      lastIndex = offset + match.length;
    });
    parts.push(text.substring(lastIndex));

    return parts;
  };

  // Function to handle links
  const renderLinks = (text) => {
    const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;

    text.replace(linkPattern, (match, linkText, url, offset) => {
      parts.push(text.substring(lastIndex, offset));
      parts.push(React.createElement("a", { key: `link-${offset}`, href: url }, linkText));
      lastIndex = offset + match.length;
    });
    parts.push(text.substring(lastIndex));

    return parts;
  };

  // Function to handle both bold text and links
  const renderText = (text) => {
    const boldParts = renderBoldText(text);
    const finalParts = [];
    
    boldParts.forEach((part, index) => {
      if (typeof part === 'string') {
        finalParts.push(...renderLinks(part));
      } else {
        finalParts.push(part);
      }
    });

    return finalParts;
  };

  description.forEach((paragraph, index) => {
    if (paragraph.startsWith("- ") || paragraph.startsWith("* ")) {
      // Handling list items
      const listText = renderText(paragraph.substring(2).trim());
      listItems.push(
        React.createElement("li", { key: `listItem-${index}` }, listText)
      );
      inList = true;
    } else {
      if (inList) {
        // Closing the list if the current paragraph is not a list item
        result.push(
          React.createElement("ul", { key: `list-${index}` }, listItems)
        );
        listItems = [];
        inList = false;
      }

      if (paragraph.startsWith("#")) {
        // Handling headings
        const level = Math.min(paragraph.lastIndexOf("#") + 1, 6);
        const headingText = renderText(paragraph.substring(level).trim());
        const headingId = hyphenate(headingText.join(''));
        const heading = React.createElement(
          `h${level}`,
          { key: `heading-${index}`, id: headingId },
          headingText
        );
        result.push(heading);
        headings.push(headingText.join(''));
      } else if (paragraph.startsWith("![") && paragraph.includes("](")) {
        // Handling images
        const altTextStart = paragraph.indexOf("![") + 2;
        const altTextEnd = paragraph.indexOf("]", altTextStart);
        const urlStart = paragraph.indexOf("](", altTextEnd) + 2;
        const urlEnd = paragraph.indexOf(")", urlStart);
        const altText = paragraph.substring(altTextStart, altTextEnd);
        const url = paragraph.substring(urlStart, urlEnd);

        result.push(
          React.createElement("img", {
            key: `image-${index}`,
            src: url,
            alt: altText
          })
        );
      } else if (paragraph.startsWith("<iframe")) {
        // Handling iframes
        const srcMatch = paragraph.match(/src="([^"]+)"/);
        const widthMatch = paragraph.match(/width="([^"]+)"/);
        const heightMatch = paragraph.match(/height="([^"]+)"/);
        const src = srcMatch ? srcMatch[1] : '';
        const width = widthMatch ? widthMatch[1] : '600';
        const height = heightMatch ? heightMatch[1] : '400';

        result.push(
          React.createElement("div", { key: "yt-iframe-container", className: "yt-iframe-container" }, [
            React.createElement("iframe", {
              key: `iframe-${index}`,
              src: src,
              // width: width,
              // height: height,
              frameBorder: "0",
              allowFullScreen: true,
              loading: "lazy"
            }),
          ])
        );
      } else {
        // Handling regular paragraphs
        const paragraphText = renderText(paragraph);
        result.push(
          React.createElement("p", { key: `paragraph-${index}` }, paragraphText)
        );
      }
    }
  });

  // In case the description ends with a list
  if (inList) {
    result.push(React.createElement("ul", { key: "list-end" }, listItems));
  }

  // Creating the table of contents (TOC) if there are headings
  if (headings.length > 0) {
    const tocItems = headings.map((heading, index) => {
      const headingId = hyphenate(heading);
      return React.createElement("li", { key: `tocItem-${index}`, className: "toc-item" },
        React.createElement("a", { href: `#${headingId}`, className: "toc-link" }, heading)
      );
    });
    const toc = React.createElement("ul", { key: "toc", className: "toc-list" }, tocItems);

    // Including TOC at the beginning of the result
    result.unshift(
      React.createElement("div", { key: "toc-container", className: "toc-container" }, [
        React.createElement("div", { key: "toc-heading", className: "toc-heading" }, "Table of Contents"),
        toc
      ])
    );
  }

  return result;
};


// const renderDescription = (description) => {
//   let result = [];
//   let listItems = [];
//   let inList = false;
//   let headings = [];

//   // Function to hyphenate the heading text
//   const hyphenate = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

//   description.forEach((paragraph, index) => {
//     if (paragraph.startsWith("- ") || paragraph.startsWith("* ")) {
//       // Handling list items
//       const listText = paragraph.substring(2).trim();
//       // Handling bold text within list items
//       const boldRegex = /(\*\*|__)(.*?)\1/g;
//       let listItemWithBold = listText;
//       let match;
//       let lastIndex = 0;
//       const boldElements = [];
//       while ((match = boldRegex.exec(listItemWithBold)) !== null) {
//         const boldText = match[2];
//         const startIndex = match.index;
//         const endIndex = match.index + match[0].length;
//         const textBefore = listItemWithBold.substring(lastIndex, startIndex);
//         const textAfter = listItemWithBold.substring(endIndex);
//         boldElements.push(textBefore);
//         boldElements.push(React.createElement("b", { key: `bold-${index}-${startIndex}` }, boldText));
//         lastIndex = endIndex;
//       }
//       boldElements.push(listItemWithBold.substring(lastIndex));
//       listItems.push(
//         React.createElement("li", { key: `listItem-${index}` }, boldElements)
//       );
//       inList = true;
//     } else {
//       if (inList) {
//         // Closing the list if the current paragraph is not a list item
//         result.push(
//           React.createElement("ul", { key: `list-${index}` }, listItems)
//         );
//         listItems = [];
//         inList = false;
//       }

//       if (paragraph.startsWith("#")) {
//         // Handling headings
//         const level = Math.min(paragraph.lastIndexOf("#") + 1, 6);
//         const headingText = paragraph.substring(level).trim();
//         // Handling bold text within headings
//         const boldRegex = /(\*\*|__)(.*?)\1/g;
//         let headingWithBold = headingText;
//         let match;
//         let lastIndex = 0;
//         const boldElements = [];
//         while ((match = boldRegex.exec(headingWithBold)) !== null) {
//           const boldText = match[2];
//           const startIndex = match.index;
//           const endIndex = match.index + match[0].length;
//           const textBefore = headingWithBold.substring(lastIndex, startIndex);
//           const textAfter = headingWithBold.substring(endIndex);
//           boldElements.push(textBefore);
//           boldElements.push(React.createElement("b", { key: `bold-${index}-${startIndex}` }, boldText));
//           lastIndex = endIndex;
//         }
//         boldElements.push(headingWithBold.substring(lastIndex));
//         const headingId = hyphenate(headingText);
//         const heading = React.createElement(
//           `h${level}`,
//           { key: `heading-${index}`, id: headingId },
//           boldElements
//         );
//         result.push(heading);
//         headings.push(headingText);
//       } else if (paragraph.startsWith("![") && paragraph.includes("](")) {
//         // Handling images
//         const altTextStart = paragraph.indexOf("![") + 2;
//         const altTextEnd = paragraph.indexOf("]", altTextStart);
//         const urlStart = paragraph.indexOf("](", altTextEnd) + 2;
//         const urlEnd = paragraph.indexOf(")", urlStart);
//         const altText = paragraph.substring(altTextStart, altTextEnd);
//         const url = paragraph.substring(urlStart, urlEnd);

//         result.push(
//           React.createElement("img", {
//             key: `image-${index}`,
//             src: url,
//             alt: altText
//           })
//         );
//       } else {
//         // Handling regular paragraphs with bold text
//         const boldRegex = /(\*\*|__)(.*?)\1/g;
//         let paragraphWithBold = paragraph;
//         let match;
//         let lastIndex = 0;
//         const boldElements = [];
//         while ((match = boldRegex.exec(paragraphWithBold)) !== null) {
//           const boldText = match[2];
//           const startIndex = match.index;
//           const endIndex = match.index + match[0].length;
//           const textBefore = paragraphWithBold.substring(lastIndex, startIndex);
//           const textAfter = paragraphWithBold.substring(endIndex);
//           boldElements.push(textBefore);
//           boldElements.push(React.createElement("b", { key: `bold-${index}-${startIndex}` }, boldText));
//           lastIndex = endIndex;
//         }
//         boldElements.push(paragraphWithBold.substring(lastIndex));
//         result.push(
//           React.createElement("p", { key: `paragraph-${index}` }, boldElements)
//         );
//       }
//     }
//   });

//   // In case the description ends with a list
//   if (inList) {
//     result.push(React.createElement("ul", { key: "list-end" }, listItems));
//   }

//   // Creating the table of contents (TOC) if there are headings
//   if (headings.length > 0) {
//     const tocItems = headings.map((heading, index) => {
//       const headingId = hyphenate(heading);
//       return React.createElement("li", { key: `tocItem-${index}`, className: "toc-item" },
//         React.createElement("a", { href: `#${headingId}`, className: "toc-link" }, heading)
//       );
//     });
//     const toc = React.createElement("ul", { key: "toc", className: "toc-list" }, tocItems);

//     // Including TOC at the beginning of the result
//     result.unshift(
//       React.createElement("div", { key: "toc-container", className: "toc-container" }, [
//         React.createElement("div", { key: "toc-heading", className: "toc-heading" }, "Table of Contents"),
//         toc
//       ])
//     );
//   }

//   return result;
// };



async function MainSection({ appDetails }) {
  return (
    appDetails && <div className="CarouselMain">
      <div className="CarouselBackground Background Cover">
        <div className="CoverContainer">
          {/*<div style={appDetails?.screenshots[0] ? {backgroundImage: `url(/images/${appDetails.screenshots[0]})`} : null} className="CoverBackgroundImage"></div>*/}
          <div className="CoverBackgroundImage"></div>
        </div>
      </div>
      <div className="CarouselContent Text">
        <div className="Section0">
          <div className="Section0Inner">
            <div className="Section0Content">
              <div className="TextContainer Container">
                <div className="Section0SectionContent">
                  <DetailsPageMetadata appName={appDetails?.name} icon={appDetails?.icon} version={appDetails?.versions[0].version} updatedAt={appDetails?.updated_at} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="UserActivity Container">
          <section className="UserActionDiv">
            <div className="Actions">
              <div className="Action Rate">
                <button aria-label="Rate The Contents of this Page" className="reset-button">
                  <span className="Stars IconSpan">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" ><path fillRule="evenodd" d="M13.71 3.408A1 1 0 0012.904 3h-1.85l-.119.007a1 1 0 00-.75.499L8.122 7.134l-4.57.641-.124.025a1 1 0 00-.688.656l-.544 1.67-.032.124a1 1 0 00.297.915l3.265 3.07-.766 4.33-.014.128a1 1 0 00.43.869l1.567 1.081.117.07a1 1 0 00.904-.001L12 18.66l4.116 2.07.127.054a1 1 0 00.898-.128l1.524-1.072.1-.08a1 1 0 00.308-.919l-.8-4.35 3.257-3.063.089-.095a1 1 0 00.172-.957l-.564-1.65-.047-.115a1 1 0 00-.76-.551l-4.58-.643-2.065-3.653-.065-.1zM11.635 5h.685l2.264 4.004 4.95.695.155.457-3.58 3.369.88 4.792-.51.358-4.484-2.256-4.407 2.239-.546-.377.842-4.762-3.59-3.377.155-.474 4.926-.69L11.635 5z"></path></svg>
                  </span>
                  <span className="ActionLabel TextBtn">Rate</span>
                </button>
              </div>
              <div className="Action Comment">
                <div>
                  <button aria-label="Go To Comments Section" className="reset-button">
                    <span className="CommentIcon IconSpan">
                      <svg width="0" height="0" viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"><path fillRule="evenodd" d="M20 3a1 1 0 01.993.883L21 4v9.586a1 1 0 01-.206.608l-.087.099-2.414 2.414a1 1 0 01-.576.284l-.131.009H13l-2.7 3.6a1 1 0 01-.683.393L9.5 21H8a1 1 0 01-.993-.883L7 20v-3H4a1 1 0 01-.993-.883L3 16V6.414a1 1 0 01.206-.608l.087-.099 2.414-2.414a1 1 0 01.576-.284L6.414 3H20zm-1 2H6.828L5 6.828V15h4v4l3-4h5.17L19 13.17V5z"></path></svg>
                    </span>
                    <span className="ActionLabel TextBtn">Comment</span>
                  </button>
                </div>
              </div>
              <div className="ActionsSpacer"></div>
              <div className="Action Download">
                <div>
                  <a aria-label="Go To Download Section" className="reset-link" href="#download">
                    <span className="IconSpan">
                      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M16.913 20a1 1 0 110 2h-10a1 1 0 010-2h10zm-1-19a1 1 0 01.994.883l.006.117v6h3.414a1 1 0 01.76 1.65l-.088.09-8.413 7.648a1 1 0 01-1.246.08l-.1-.08L2.828 9.74a1 1 0 01.556-1.733L3.5 8h3.413V2a1 1 0 01.884-.993L7.913 1h8zm-1 2h-6v7H6.086l5.827 5.297L17.74 10h-2.826V3z" fillRule="evenodd"></path></svg>
                    </span>
                    {/* <span className="ActionLabel TextBtn">Download</span> */}
                  </a>
                </div>
              </div>
              <ShareAction />
            </div>
          </section>
        </div>
        <div>
          <div className="Container">
            <div>
              <div className="TextContent">
                <div className="post-theme-dark">
                  {appDetails &&
                    appDetails?.description &&
                    renderDescription(appDetails.description)
                  }
                  <div id="download">
                    <div className="DownloadButton">
                      <a
                        // onClick={(event) => downloadApp(appDetails.versions[0].download_link, appDetails.name, event)}
                        target="_blank" 
                        // download={`${appDetails?.name}.apk`} 
                        aria-label={`${appDetails?.name} Free download`} 
                        rel="nofollow noreferrer noopener"
                        href="#"
                        // href={`/files${appDetails?.versions[0].download_link.startsWith('/') ? appDetails?.versions[0].download_link : `/${appDetails?.versions[0].download_link}`}`}
                      >
                        <span className="AAlignMiddle">Download {appDetails?.name}</span>
                      </a>
                      <div className="AdditionalDownloadInfo Small">
                        <div>
                          Works on all {" "}
                          {appDetails?.versions[0].supported_cpu_architectures.map(
                            (item, index) => (
                              <b key={index}>
                                {item}
                                {index !==
                                  appDetails.versions[0].supported_cpu_architectures.length -
                                  1 && ", "}
                              </b>
                            )
                          )}{" devices."}
                        </div>
                        <div>Requires {appDetails?.versions[0].required_android_version}</div>
                      </div>
                    </div>
                  </div>
                  {appDetails?.screenshots[0] && <ScreenshotCarousel appName={appDetails.name} screenshots={appDetails.screenshots} />}
                  {/*  */}
                  <DetailedMetadataContainer
                    appName={appDetails?.name}
                    version={appDetails?.versions[0].version}
                    developer={appDetails?.developer}
                    devWebsite={appDetails?.developer_link}
                    packageName={appDetails?.package_name}
                    updatedAt={appDetails?.updated_at}
                    size={appDetails?.size}
                    rAndroidVersions={appDetails?.versions[0].required_android_version}
                    sArch={appDetails?.versions[0].supported_cpu_architectures}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="SideSection">
        <section className="SideSectionContent">
          <div className="SideHeader">
            <h2>
              {/*<Link href="/apps" className="user-link">*/}
                {/*{appDetails?.type === "game" ? `Games like ${appDetails?.name}` : appDetails?.type === "app" ? `Apps like ${appDetails?.name}` : "You May also like"}*/}
                {appDetails?.type === "game" ? `You May also like` : appDetails?.type === "app" ? `You May also like` : "You May also like"}
              {/*</Link>*/}
            </h2>
            <button className="reset-button">
              <span className="BrandColor">
                {/* <span className="_20Nv2 _1BAdb _3mveT"><svg width="0" height="0" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clip-rule="evenodd" d="M12.95 3.05a1 1 0 010 1.414L9.415 8l3.606 3.608a1 1 0 01.083 1.32l-.083.094a1 1 0 01-1.32.083l-.094-.083L8 9.414 4.465 12.95a1 1 0 01-1.414-1.414l3.535-3.537-3.464-3.463a1 1 0 01-.083-1.32l.083-.095a1 1 0 011.32-.083l.094.083L8 6.585l3.536-3.535a1 1 0 011.414 0z" fill="currentColor"></path></svg>
              </span> */}
                {">"} More
              </span>
            </button>
          </div>
          <Suspense fallback={<HorzAppItemListPlaceholder />}>
            <GamesLike tags={appDetails?.tags || []} type={appDetails?.type} exclude={appDetails?.name}/>
          </Suspense>
          {/* <ul className="SideAppList">
            {apps.map((app, index) =>
              <AppCard key={index} app={app} />
            )}
          </ul> */}
        </section>
      </div>
    </div>
  );
}

export default MainSection;