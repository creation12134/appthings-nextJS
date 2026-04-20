"use client";

// import Nav from "../components/Nav";
import Link from "next/link";
import { useEffect } from 'react'

function Error({
  error,
  reset,
}) {
	useEffect(() => {
    // Log the error to an error reporting service
	    console.error(error)
	  }, [error])
	return (
		<main className="main">
            {/*<Nav />*/}
			<div
				style={{
					height: "40vh",
					display: "flex",
					flexDirection: "column",
					paddingLeft: "20px",
					paddingRight: "20px",
					justifyContent: "center",
				}}
			>
				<div>
					<h1 style={{ fontSize: "28px" }}>Error Loading Page</h1>
					<p>There's something wrong with this page. Please <Link href={"/pages/Contact"}>Report this</Link> error so we can have it fixed</p>
				</div>
			</div>
		</main>
	);
}

export default Error;
