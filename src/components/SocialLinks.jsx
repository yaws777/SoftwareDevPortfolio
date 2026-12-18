import { profile } from '../data/portfolio.js'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import { iconButton } from './ui.jsx'

export default function SocialLinks() {
  const links = [
    { href: profile.github, label: 'GitHub profile', Icon: GithubIcon },
    { href: profile.linkedin, label: 'LinkedIn profile', Icon: LinkedinIcon },
  ].filter((link) => link.href)

  return links.map(({ href, label, Icon }) => (
    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={iconButton} aria-label={`${label} (opens in a new tab)`} title={label}>
      <Icon />
    </a>
  ))
}
