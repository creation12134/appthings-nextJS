"use client"

import { useState, useEffect } from "react";
import { fetchApps } from "../../server/actions/actions";
import SearchAppList from "./SearchAppList";

const AppsRes = () => {
    const [data, setData] = useState([]);
    const [error, setError] = useState();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            const res = await fetchApps();
            const { data, error } = res
            setData(data);
            setError(error)
            setIsLoading(false);
        };

        fetchData();
    }, []);

    const [dots, setDots] = useState('');

    useEffect(() => {
        const intervalId = setInterval(() => {
            setDots(dots => {
                if (dots.length === 2) return '';
                else return dots + '.';
            });
        }, 180);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <>
            {isLoading && <div>Loading .{dots}</div>}
            {!isLoading && error !== null ? <div>Something went wrong</div> : null}
            {!isLoading && data && data.length > 0 && <SearchAppList searchResArray={data} />}
            {!isLoading && data && !data.length > 0 && <div>Not found</div>}
        </>
    )
}

export default AppsRes