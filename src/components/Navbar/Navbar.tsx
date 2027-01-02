'use client'
import React, { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '@/constants'
import { useTheme } from 'next-themes';
import { FiSearch, FiSun, FiMoon } from 'react-icons/fi';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { gsap, prefersReducedMotion } from '@/animations/gsapAnimations';
import Signature from './Signature';
import Search from '@/components/Search';
import type { ISearchItem } from '@/utils/search';

// Only scale: a transition on everything would slow down the spin of the theme button
const ICON_BUTTON = 'p-3 rounded-lg transition-[scale] duration-150 motion-safe:active:scale-94 hover:bg-bg-highlight cursor-pointer focus-visible:outline-2 focus-visible:outline-accent'

const Navbar: React.FC<{ searchItems: ISearchItem[] }> = ({ searchItems }) => {
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const pathname = usePathname();
	const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
	const [menuPage, setMenuPage] = useState(pathname);
	// The menu stays until the new page is there. Closing it on the tap would show the old page again for a moment.
	if (menuPage !== pathname) {
		setMenuPage(pathname);
		setIsNavOpen(false);
	}
	const menuButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isNavOpen) return;
		const close = () => setIsNavOpen(false);
		const closeOnEscape = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			close();
			menuButtonRef.current?.focus();
		};
		// The menu does not exist on wide screens, so a turned tablet must not stay covered
		const wide = window.matchMedia('(min-width: 64rem)');
		addEventListener('keydown', closeOnEscape);
		wide.addEventListener('change', close);
		// Keyboard and screen readers must not reach the covered page
		const covered = document.querySelectorAll<HTMLElement>('main, main ~ :is(div, section, footer)');
		covered.forEach((element) => { element.inert = true; });
		document.body.style.overflow = 'hidden';
		return () => {
			removeEventListener('keydown', closeOnEscape);
			wide.removeEventListener('change', close);
			covered.forEach((element) => { element.inert = false; });
			document.body.style.overflow = '';
		};
	}, [isNavOpen]);

	// The same two buttons on every screen. On phones they are covered while the menu is open.
	const tools = <>
		<button onClick={() => setIsSearchOpen(true)} className={ICON_BUTTON} aria-label="Search">
			<FiSearch className="text-xl" />
		</button>
		<ThemeButton />
	</>;

	return (
		<header className={`flex justify-center w-full top-0`}>
			<nav className="flex justify-between items-center py-2 lg:py-6 px-8 w-full max-w-300">
				<Link className="flex items-center cursor-pointer" href={'/'} inert={isNavOpen}>
					<Signature />
				</Link>

				{/* What we see on larger screen */}
				<div className="lg:flex hidden gap-12 text-md items-center">
					{NAV_LINKS.map((link) => (
						<Link href={link.href} key={link.key}
							  className="font-medium hover:text-text-subdued py-3 md:py-6">
							{link.label}
						</Link>
					))}
					<div className="flex items-center">{tools}</div>
				</div>

				<div className="flex items-center lg:hidden">
					<div className="flex items-center" inert={isNavOpen}>{tools}</div>
					<button
						ref={menuButtonRef}
						onClick={() => setIsNavOpen(!isNavOpen)}
						aria-label="Menu"
						aria-expanded={isNavOpen}
						aria-controls="mobile-menu"
						className="block z-50 p-6 -mr-6 cursor-pointer relative focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-accent"
					>
						<span className={`block h-0.5 w-6 rounded-xs bg-text-primary transition duration-300 ${isNavOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
						<span className={`block mt-2 h-0.5 w-6 rounded-xs bg-text-primary transition duration-300 ${isNavOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
					</button>
				</div>
			</nav>

			{/* Mobile menu. Always rendered, so it can fade out too */}
			<div
				id="mobile-menu"
				className={`fixed inset-x-0 top-0 z-40 flex h-dvh flex-col items-center justify-center bg-bg-base text-text-primary transition-[opacity,visibility] duration-150 lg:hidden ${isNavOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
			>
				{NAV_LINKS.map((link, index) => (
					<Link
						key={link.key}
						href={link.href}
						onClick={() => { if (link.href === pathname) setIsNavOpen(false); }}
						style={{ '--enter-from': '20px', animationDelay: `${400 + index * 150}ms` } as React.CSSProperties}
						className={`py-7.5 text-[52px] font-medium transition-opacity duration-200 hover:opacity-50 focus-visible:outline-2 focus-visible:outline-accent ${isNavOpen ? 'motion-safe:animate-[enter_500ms_cubic-bezier(0.215,0.61,0.355,1)_backwards]' : ''}`}
					>
						{link.label}
					</Link>
				))}
			</div>
			<Search items={searchItems} open={isSearchOpen} setOpen={(open) => { setIsSearchOpen(open); if (open) setIsNavOpen(false); }} />
		</header>
	);
};

const ThemeButton = () => {
	const { resolvedTheme, setTheme } = useTheme();
	const ref = useRef<HTMLButtonElement>(null);

	const toggle = () => {
		setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
		if (!prefersReducedMotion()) gsap.fromTo(ref.current, { scale: 0.6, rotation: -90 }, { scale: 1, rotation: 0, duration: 0.3, ease: 'power2.out', overwrite: true });
	};

	// Both icons are always there, so nothing moves once the theme is known
	return (
		<button ref={ref} onClick={toggle} className={ICON_BUTTON} aria-label="Toggle dark mode">
			<FiSun className="hidden text-xl dark:block" />
			<FiMoon className="text-xl dark:hidden" />
		</button>
	);
};

export default Navbar;
