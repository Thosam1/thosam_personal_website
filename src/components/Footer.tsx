import SocialLinks from '@/components/SocialLinks'
import { FULL_NAME } from '@/constants'

// The bottom padding keeps the icons clear of the scroll-to-top button, until the screen is wide enough for both.
export default function Footer() {
    return (
        <footer className="mx-auto max-w-3xl px-6 pb-20 lg:pb-10">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border-default pt-5">
                <p className="text-sm">© {new Date().getFullYear()} {FULL_NAME}</p>
                <SocialLinks className="sm:-mr-2.5" />
            </div>
        </footer>
    )
}
