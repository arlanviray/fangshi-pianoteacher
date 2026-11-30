/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // build a static site into out/, uploaded as-is to the web server
  output: "export",
  // the Contentful read-only keys are needed in the browser too, to refresh content
  env: {
    CONTENTFUL_SPACE_ID: process.env.CONTENTFUL_SPACE_ID,
    CONTENTFUL_ACCESS_TOKEN: process.env.CONTENTFUL_ACCESS_TOKEN,
  },
}

module.exports = nextConfig
