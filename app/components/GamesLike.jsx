import { fetchWithTags } from "../../server/actions/actions"
import AppItem from "./AppItem"


export default async function GamesLike({tags, type, exclude}) {
  if (!Array.isArray(tags)) {
    tags = [];
  }
  tags.push("featured");
  // const additionalTags = ["social media", "photo editing"];
  // const updatedTags = [...tags, ...additionalTags];
  const likeWhat = await fetchWithTags(tags, type)
    .then(response => {
      if (response.error) {
        console.error("Error fetching data:", response.error);
      } else {
        // console.log("Apps:", response.data.apps);
        // console.log("Games:", response.data.games);
        return {
          gamesLike: response.data.games,
          appsLike: response.data.apps
        }
      }
    })
    .catch(error => {
      console.error("Unexpected error:", error);
    });
  const gamesLike = likeWhat?.gamesLike || []
  const appsLike = likeWhat?.appsLike || []
  // console.log(gamesLike, appsLike)
  // console.log(exclude)


    return (
        <ul className="SideAppList">
            {gamesLike && gamesLike.length > 0 && gamesLike.map((app, index) => {
                if (app.name !== exclude) {
                return <AppItem key={index} app={app} />
            }
          }
            )}
            {appsLike && appsLike.length > 0 && appsLike.map((app, index) => {
                if (app.name !== exclude) {
                return <AppItem key={index} app={app} />
            }
          }
            )}
          </ul>
    );
}