"use client"

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { searchAction } from "../../server/actions/searchAction";
import SearchAppList from "./SearchAppList";

const SearchRes = () => {
    const search = useSearchParams();
    const searchQuery = search ? search.get("q") : null;

    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searchInitiated, setSearchInitiated] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setSearchInitiated(true); // Mark the search as initiated
            const res = await searchAction(searchQuery);
            const { data, error } = res;
            setData(data);
            setIsLoading(false);
        };

        if (searchQuery) {
            fetchData();
        }
    }, [searchQuery]);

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
        <div className="SectionContent">
            {isLoading && <div>Searching .{dots}</div>}
            {!isLoading && searchInitiated && data && data.length > 0 && <SearchAppList searchResArray={data} />}
            {!isLoading && searchInitiated && data && data.length === 0 && <div>Not found</div>}
        </div>
    );
}

export default SearchRes;