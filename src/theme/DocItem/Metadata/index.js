import React from 'react';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import images from '../../../discovery/generated.json';

export default function DocItemMetadata() {
  const {metadata, frontMatter, assets} = useDoc();
  const {siteConfig} = useDocusaurusContext();
  const url = siteConfig.url + metadata.permalink;
  const image = assets.image ?? frontMatter.image ?? images[metadata.source] ?? images.home;
  const organization = 'https://airframes.io/#organization';
  const schema = {'@context':'https://schema.org','@type':'TechArticle','@id':url+'#article',
    url, headline:metadata.title, description:metadata.description, inLanguage:'en',
    publisher:{'@type':'Organization','@id':organization,name:'Airframes',url:'https://airframes.io/'},
    isPartOf:{'@type':'WebSite','@id':siteConfig.url+'/#website',name:siteConfig.title,url:siteConfig.url+'/'}};
  return <PageMetadata title={metadata.title} description={metadata.description} keywords={frontMatter.keywords} image={image}>
    <script type="application/ld+json">{JSON.stringify(schema).replace(/</g,'\\u003c')}</script>
  </PageMetadata>;
}
