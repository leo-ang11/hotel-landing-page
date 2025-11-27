'use client'
import Hero from "../components/Hero";
import Header from "../components/Header";
import Rooms from "../components/Rooms";
import Trending from "../components/Trending";
import Information from "../components/Information";
import Footer from "../components/Footer";

export default function Home() {

  return (
    <main>
      <Header />
      <Hero />
      <Trending />
      <Rooms />
      <Information />
      <Footer />
    </main>
  );
}
