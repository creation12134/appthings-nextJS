const AppItemPlaceholder = () => {

    return (
        <div className="AppItem">
            <div className="AppEntryLink">
                <div className="Grid" style={{width: "100%", height: "100px"}}>
                </div>
            </div>
        </div>
    );
};



export default function HorzAppItemListPlaceholder() {
    return (
        <div className="SideAppList">
        <AppItemPlaceholder />
        </div>
    );
}