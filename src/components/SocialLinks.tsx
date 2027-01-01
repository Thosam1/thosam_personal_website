import { FaXTwitter } from 'react-icons/fa6'
import { FiGithub, FiInstagram, FiLinkedin, FiYoutube } from 'react-icons/fi'
import EmailLink from '@/components/EmailLink'
import { GITHUB_LINK, INSTAGRAM_LINK, LINKEDIN_LINK, X_LINK, YOUTUBE_LINK } from '@/constants'

const SOCIALS = [
    { label: 'YouTube', href: YOUTUBE_LINK, Icon: FiYoutube },
    { label: 'Instagram', href: INSTAGRAM_LINK, Icon: FiInstagram },
    { label: 'X', href: X_LINK, Icon: FaXTwitter },
    { label: 'GitHub', href: GITHUB_LINK, Icon: FiGithub },
    { label: 'LinkedIn', href: LINKEDIN_LINK, Icon: FiLinkedin },
]

const ICON = 'flex size-10 items-center justify-center text-xl pointer-coarse:h-11 transition duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-accent motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-94'

// The negative margin lines the first icon up with the text above it.
export default function SocialLinks({ className = '' }: { className?: string }) {
    return (
        <ul className={`-ml-2.5 flex flex-wrap ${className}`}>
            {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={ICON}><Icon aria-hidden /></a>
                </li>
            ))}
            <li><EmailLink className={ICON} /></li>
        </ul>
    )
}
