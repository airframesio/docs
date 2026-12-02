import React from 'react';
import Layout from '@theme/Layout';
import { Hero, Paths, Modes, Products, Community } from '../components/Home/Home';

export default function Home() {
  return (
    <Layout
      title="Documentation"
      description="Feed Airframes with xng, Airwaves OS or your own decoders, and use everything the platform offers: messages, flights, ATC audio, ships, balloons, apps and the API."
    >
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
