import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { getBlogPosts } from '../page';
import { unstable_noStore as noStore } from 'next/cache';
import { MDXRemote } from 'next-mdx-remote/rsc';
// import Nav from "../../components/Nav";


export function CustomMDX(props) {
    return (
        <MDXRemote
            {...props}
            // components={{ ...components, ...(props.components || {}) }}
        />
    );
}

export async function generateMetadata({
    params
}) {
    let post = getBlogPosts().find((post) => post.slug === params.slug);
    if (!post) {
        return;
    }

    let {
        title,
        publishedAt: publishedTime,
        summary: description,
        image,
    } = post.metadata;
    let ogImage = image
        ? `https://anmods.info/${image}`
        : `https://anmods.info/og?title=${title}`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            type: 'article',
            publishedTime,
            url: `https://anmods.info/posts/${post.slug}`,
            images: [
                {
                    url: ogImage,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
        },
    };
}

function formatDate(date) {
    noStore();
    let currentDate = new Date().getTime();
    if (!date.includes('T')) {
        date = `${date}T00:00:00`;
    }
    let targetDate = new Date(date).getTime();
    let timeDifference = Math.abs(currentDate - targetDate);
    let daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

    let fullDate = new Date(date).toLocaleString('en-us', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });

    if (daysAgo < 1) {
        return 'Today';
    } else if (daysAgo < 7) {
        return `${fullDate} (${daysAgo}d ago)`;
    } else if (daysAgo < 30) {
        const weeksAgo = Math.floor(daysAgo / 7)
        return `${fullDate} (${weeksAgo}w ago)`;
    } else if (daysAgo < 365) {
        const monthsAgo = Math.floor(daysAgo / 30)
        return `${fullDate} (${monthsAgo}mo ago)`;
    } else {
        const yearsAgo = Math.floor(daysAgo / 365)
        return `${fullDate} (${yearsAgo}y ago)`;
    }
}

export default function Blog({ params }) {
    let post = getBlogPosts().find((post) => post.slug === params.slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="main">
            {/*<Nav />*/}
            <div>
                <div className="SectionContent">
                    <div style={{margin: "auto"}}>
                        {post.metadata.image && <picture style={{display: "block", maxWidth: "1200px", margin: "auto"}}><img style={{marginBottom: "4px", marginLeft: "auto", maxWidth:"12rem"}} src={`${post.metadata.image}`} alt={`${post.metadata.title}`}/></picture>}
                        <div style={{maxWidth: "42rem", margin: "auto"}} className="sub-page post-theme-dark">
                            <section>
                                <script
                                    type="application/ld+json"
                                    suppressHydrationWarning
                                    dangerouslySetInnerHTML={{
                                        __html: JSON.stringify({
                                            '@context': 'https://schema.org',
                                            '@type': 'BlogPosting',
                                            headline: post.metadata.title,
                                            datePublished: post.metadata.publishedAt,
                                            dateModified: post.metadata.publishedAt,
                                            description: post.metadata.summary,
                                            image: post.metadata.image
                                                ? `https://anmods.info${post.metadata.image}`
                                                : `https://anmods.info/og?title=${post.metadata.title}`,
                                            url: `https://anmods.info/posts/${post.slug}`,
                                            author: {
                                                '@type': 'Organization',
                                                name: 'anmods.info',
                                            },
                                        }),
                                    }}
                                />
                                <h1>
                                    {post.metadata.title}
                                </h1>
                                <div>
                                    <Suspense fallback={<p className="Small" />}>
                                        <p className="Small">
                                            {formatDate(post.metadata.publishedAt)}
                                        </p>
                                    </Suspense>
                                </div>
                                <article>
                                    <CustomMDX source={post.content} />
                                </article>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}