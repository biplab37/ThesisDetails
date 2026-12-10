export interface JuliaPackage {
  name: string;
//   tagline: string;
  description: string;
  installCmd: string;
  repoUrl: string;
  docsUrl?: string;
//   tags: string[];
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  doiOrArxiv: string;
  url: string;
  highlight?: boolean;
}