import React from 'react';
import Layout from '@theme/Layout';
import images from '../discovery/generated.json';
import Head from '@docusaurus/Head';
import {PageMetadata} from '@docusaurus/theme-common';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

const plugins = [() => ({ components: { onlineValidatorBadge: () => null } })];

export default function ApiReference() {
  return (
    <Layout
      title="API Reference"
      description="Complete API documentation for the Airframes REST API">
      <PageMetadata title="API Reference" image={images.reference} />
      <Head><script type="application/ld+json">{"{\"@context\": \"https://schema.org\", \"@type\": \"WebPage\", \"@id\": \"https://docs.airframes.io/api-reference#webpage\", \"name\": \"Airframes API Reference\", \"url\": \"https://docs.airframes.io/api-reference\", \"isPartOf\": {\"@type\": \"WebSite\", \"@id\": \"https://docs.airframes.io/#website\", \"name\": \"Airframes Docs\", \"url\": \"https://docs.airframes.io/\"}, \"publisher\": {\"@type\": \"Organization\", \"@id\": \"https://airframes.io/#organization\", \"name\": \"Airframes\", \"url\": \"https://airframes.io/\"}}"}</script></Head>
      <div style={{ padding: '20px' }}>
        <h1>Airframes API Reference</h1>
        <p>
          Filter by tag, then expand an operation to see its parameters. Start with
          {' '}<a href="/api/examples">common tasks</a> or check
          {' '}<a href="/api/changes">API changes</a>. You can also
          {' '}<a href="/api/openapi.yaml">download the OpenAPI file</a>.
        </p>
        <p>
          <strong>Try it out sends a real request.</strong> Check the selected server before
          executing. Start with a public GET. For protected endpoints,
          {' '}<a href="/api/authentication">authorize with one key</a>. Writes can change
          data on your account.
        </p>
        <SwaggerUI
          url="/api/openapi.yaml"
          docExpansion="list"
          defaultModelsExpandDepth={-1}
          defaultModelExpandDepth={2}
          tryItOutEnabled={false}
          plugins={plugins}
          deepLinking={true}
          displayRequestDuration={true}
          filter={true}
          showExtensions={true}
          showCommonExtensions={true}
        />
      </div>
    </Layout>
  );
}
