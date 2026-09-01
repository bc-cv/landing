import type { NextConfig } from 'next';

const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const [repositoryOwner = 'bc-cv', repositoryName = 'landing'] =
  process.env.GITHUB_REPOSITORY?.split('/') ?? [];
const pagesBasePath = `/${repositoryName}`;

const nextConfig: NextConfig = isGitHubPages
  ? {
      output: 'export',
      trailingSlash: true,
      env: {
        NEXT_PUBLIC_BASE_PATH: pagesBasePath,
        NEXT_PUBLIC_SITE_ORIGIN: `https://${repositoryOwner}.github.io${pagesBasePath}/`,
      },
    }
  : {};

export default nextConfig;
