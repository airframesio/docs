import React from 'react';
import Layout from '@theme/Layout';
import images from '../discovery/generated.json';
import Head from '@docusaurus/Head';
import {PageMetadata} from '@docusaurus/theme-common';
import { Hero, Paths, Modes, Products, Community } from '../components/Home/Home';

export default function Home() {
  return (
    <Layout
      title="Documentation"
      description="Feed Airframes with xng, Airwaves OS or your own decoders, and use everything the platform offers: messages, flights, ATC audio, ships, balloons, apps and the API."
    >
      <PageMetadata title="Documentation" image={images.home} />
      <Head><script type="application/ld+json">{"{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"@id\": \"https://docs.airframes.io/#webpage\", \"name\": \"Airframes Docs\", \"url\": \"https://docs.airframes.io/\", \"isPartOf\": {\"@type\": \"WebSite\", \"@id\": \"https://docs.airframes.io/#website\", \"name\": \"Airframes Docs\", \"url\": \"https://docs.airframes.io/\"}, \"publisher\": {\"@type\": \"Organization\", \"@id\": \"https://airframes.io/#organization\", \"name\": \"Airframes\", \"url\": \"https://airframes.io/\"}}"}</script></Head>
      <Hero />
      <main>
        <Paths />
        <Modes />
        <Products />
        <Community />
      </main>
    </Layout>
  );
}
