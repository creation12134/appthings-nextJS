// import Nav from "./components/Nav";
import CarouselSection from "./components/CarouselSection";
import MainContent from "./components/MainContent";

export const revalidate = process.env.NODE_ENV === 'production' ? 3600 : 60;

export const metadata = {
  title: "ANMods, MOD APK Downloads - Discover, Download Premium Android Apps and Game MODs",
  description: "Free MOD APK downloads for Android. Discover and download the best Android MOD apk and games. 100% Working, Free and Safe Mod Android Games And Apps",
};

export default function Home() {
  return (
    <main className="main">
      {/*<Nav />*/}
      <CarouselSection>
        <MainContent />
      </CarouselSection>
    </main>
  );
}
