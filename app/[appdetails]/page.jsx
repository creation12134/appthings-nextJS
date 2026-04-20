// import Nav from "../components/Nav";
import MainSection from "../components/MainSection";
import { notFound } from 'next/navigation'


export async function generateMetadata({ params }) {
    const appId = params.appdetails;
    const res = await fetch(
        `https://anmods-test.vercel.app/api/appdetails/${appId}`,
        { next: { revalidate: process.env.NODE_ENV === 'production' ? 60 : 60 } }
    );
    if (!res.ok) {
        // This will activate the closest `error.js` Error Boundary
        console.log("Couldn't Fetch data from the api")
        throw new Error('Failed to fetch data')
    }

    const data = await res.json();
    return {
        title: data.data && `${data.data.name} for Android devices`,
        description: data.data && `${data?.data?.meta?.description || `${data.data?.name} for Android.` }`,
    }
}

export default async function Page({ params }) {
    const appId = params.appdetails;
    const res = await fetch(
        `https://anmods-test.vercel.app/api/appdetails/${appId}`,
        { next: { revalidate: process.env.NODE_ENV === 'production' ? 60 : 60 } }
    );

    if (!res.ok) {
        // This will activate the closest `error.js` Error Boundary
        console.log("Couldn't Fetch data from the api")
        throw new Error('Failed to fetch data')
    }

    const data = await res.json();

    if (data.error === "Nothing found") {
        notFound()
    }
    // console.log(data)


    return (
        <main className="main">
            {/*<Nav />*/}
            {data?.data ?
                <MainSection appDetails={data.data} />
                : <div>Loading...</div>}
        </main>
    );
}