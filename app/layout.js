import Script from "next/script";
import { default as Loader } from "nextjs-toploader";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import "./app.css";
import "./components/nav.css";


export const metadata = {
  icons: [
    { rel: 'icon', url: '/favicon.ico?v=2' },
    { rel: 'apple-touch-icon', sizes: '180x180', url: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', url: '/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', url: '/favicon-16x16.png' },
    { rel: 'manifest', url: '/site.webmanifest' },
  ],
};


export default function RootLayout({ children }) {
	
	const loaderProps = {
		color: "#3b49df",
		initialPosition: 0.08,
		crawlSpeed: 200,
		height: 4,
		crawl: true,
		showSpinner: false,
		easing: "ease",
		speed: 200,
		shadow: "false",
		zIndex: 1600,
		showAtBottom: false,
	};

	return (
		<html lang="en">
			<body className="theme-light surface surface-primary">
				{/* Google tag (gtag.js) */}
				<Script
					// strategy="afterInteractive"
					async
					src="https://www.googletagmanager.com/gtag/js?id=G-V1PX7TL364"
				/>
				<Script
					// strategy="afterInteractive"
					dangerouslySetInnerHTML={{
						__html: `
						  window.dataLayer = window.dataLayer || [];
						  function gtag(){dataLayer.push(arguments);}
						  gtag('js', new Date());
						  gtag('config', 'G-V1PX7TL364');
						`,
					  }}
				/>
				<script
					type="application/ld+json"
					suppressHydrationWarning
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "WebSite",
							name: "ANMods",
							alternateName: "AN Mods",
							url: "https://anmods.info/",
							potentialAction: {
								"@type": "SearchAction",
								target: {
									"@type": "EntryPoint",
									urlTemplate:
										"https://anmods.info/search?q={search_term_string}",
								},
								"query-input": "required name=search_term_string",
							},
						}),
					}}
				/>
				<Loader {...loaderProps} />
				<Nav />
				{children}
				<Footer />
			</body>
		</html>
	);
}
