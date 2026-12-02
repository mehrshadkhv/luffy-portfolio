import React from 'react';
import graphImage from '../assets/github-contributions.svg';
import { GithubIcon } from './icons';

export const GitHubContributionsGraph: React.FC<{ username: string }> = ({ username }) => {
  const profileUrl = `https://github.com/${username}`;

  return (
    <section id="github-contributions" className="animated-item anim-fadeInUp">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-text-primary dark:text-dark-text-primary flex items-center">
          <span className="inline-block w-1.5 h-1.5 bg-text-secondary dark:bg-dark-text-secondary rounded-full mr-2.5 align-middle"></span>
          GitHub Contributions
        </h2>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer"
          className="text-sm font-medium text-accent-green hover:text-accent-green/80 transition-colors inline-flex items-center group"
          aria-label={`View ${username}'s latest activity on GitHub`}>
          <GithubIcon className="w-4 h-4 mr-1.5" />
          View Profile
        </a>
      </div>
      <figure className="p-4 bg-card dark:bg-dark-card rounded-lg shadow-md border border-border dark:border-dark-border overflow-hidden">
        <a href={profileUrl} target="_blank" rel="noopener noreferrer">
          <img src={graphImage} alt={`Snapshot of ${username}'s GitHub contributions; open the live profile`}
            width={663} height={104} className="w-full h-auto" />
        </a>
        <figcaption className="mt-2 text-xs text-text-secondary dark:text-dark-text-secondary">
          Saved snapshot. Visit GitHub for the latest activity.
        </figcaption>
      </figure>
    </section>
  );
};
