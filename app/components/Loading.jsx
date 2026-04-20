import { useEffect, useState } from "react"
import { useNavigation, useLocation } from "@remix-run/react"

const Loading = ({ progress }) => {
    const [loadingState, setLoadingState] = useState(0)
    const path = useLocation()


    useEffect(() => {
        setLoadingState(0); // Initialize loading state

        let animationFrameId;

        const updateLoadingState = () => {
            setLoadingState(prevLoadingState => {
                // Increment loading state based on current value
                const newState = prevLoadingState >= 80 ? (prevLoadingState === 88 ? 89 : prevLoadingState + 4) : prevLoadingState + 10;
                return newState;
            });

            // Continue animation until loading state reaches 98
            if (loadingState < 98) {
                animationFrameId = requestAnimationFrame(updateLoadingState);
            }
        };

        // Initiate animation loop
        animationFrameId = requestAnimationFrame(updateLoadingState);

        // Clean up animation frame when component unmounts or pathname changes
        return () => cancelAnimationFrame(animationFrameId);
    }, [path.pathname]);
    

    const navigation = useNavigation();
    return (
        <div className={`loading-progress ${navigation.state === "loading" ? "showing" : ""}`}></div>
    );
    
}

export default Loading