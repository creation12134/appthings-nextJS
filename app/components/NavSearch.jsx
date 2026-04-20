"use client"


import { useState, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";


const NavSearch = () => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
    const [loading, setLoading] = useState(false);
    const [lineWidth, setLineWidth] = useState(0);

    useEffect(() => {
        const query = searchParams.get("q");
        setSearchQuery(query || "");
    }, [searchParams]);

    useEffect(() => {
        let interval;
        if (loading) {
            setLineWidth(0);
            interval = setInterval(() => {
                setLineWidth((prev) => (prev < 100 ? prev + 10 : 100));
            }, 100);
        }
        return () => clearInterval(interval);
    }, [loading]);

    useEffect(() => {
        router.prefetch('/search');
    }, [router]);

    const handleSearch = async (event) => {
        event.preventDefault();
        setLoading(true);

        const encodedSearchQuery = encodeURI(searchQuery);
        if (searchQuery) {
            await router.push(`/search?q=${encodedSearchQuery}`);
        }
        setLoading(false);
    };

    return (
        <form onSubmit={handleSearch} action="/search" className="NavSearchForm" style={{ position: 'relative' }}>
            <div style={{
                    position: 'relative',
                }} className="FormContainer">
                <input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    className="SearchInput"
                    name="q"
                    aria-invalid="false"
                    id="NavSearchInput"
                    autoComplete="off"
                    placeholder="Search"
                    aria-label="Search"
                    type="text"
                />
            </div>
            {loading && (
                <div style={{
                    position: 'absolute',
                    bottom: '-2px',
                    left: 0,
                    height: '2px',
                    backgroundColor: '#007bff',
                    width: `${lineWidth}%`,
                    transition: 'width 0.1s linear'
                }} />
            )}
        </form>
    );
};

export default NavSearch;