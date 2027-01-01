'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FULL_NAME, NAV_LINKS } from '@/constants'
import styles from './navbar.module.css'
import Image from "next/image";
import { useTheme } from 'next-themes';
import { FiSearch, FiSun, FiMoon } from 'react-icons/fi';
import Link from 'next/link';
import { TransitionLink } from '@/components/PageTransition';
import { gsap, useGSAP } from '@/animations/gsapAnimations';
import { getLenis } from '@/components/SmoothScroll';
import Search from '@/components/Search';
import type { ISearchItem } from '@/utils/search';

const Navbar: React.FC<{ searchItems: ISearchItem[] }> = ({ searchItems }) => {
	const [isSearchOpen, setIsSearchOpen] = useState(false);
	const [isNavOpen, setIsNavOpen] = useState<boolean>(false);
	const [mounted, setMounted] = useState(false);
	const { theme, setTheme } = useTheme();
	const mobileMenuRef = useRef<HTMLDivElement>(null);
	const navItemsRef = useRef<HTMLDivElement>(null);
	const desktopThemeRef = useRef<HTMLButtonElement>(null);
	const mobileThemeRef = useRef<HTMLButtonElement>(null);

	const toggleNav = () => {
		setIsNavOpen(!isNavOpen);
	};

	useEffect(() => {
		setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect -- Standard hydration guard for next-themes
	}, []);

	useEffect(() => {
		const lenis = getLenis();
		if (isNavOpen) {
			document.body.style.overflow = "hidden";
			lenis?.stop();
		} else {
			document.body.style.overflow = "unset";
			lenis?.start();
		}
	}, [isNavOpen]);

	// Animate mobile menu fade in / fade out
	useEffect(() => {
		const menu = mobileMenuRef.current;
		const navItems = navItemsRef.current;
		if (!menu || !navItems) return;

		if (isNavOpen) {
			// Fade in background
			gsap.set(menu, { visibility: 'visible' });
			gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'power2.out' });

			// Stagger links in
			const items = navItems.children;
			if (items.length > 0) {
				gsap.fromTo(items,
					{ y: 20, opacity: 0 },
					{ y: 0, opacity: 1, duration: 0.5, stagger: 0.15, delay: 0.4, ease: 'power2.out' }
				);
			}
		} else {
			// Fade out
			gsap.to(menu, {
				opacity: 0,
				duration: 0.15,
				ease: 'power2.in',
				onComplete: () => { gsap.set(menu, { visibility: 'hidden' }); },
			});
		}
	}, [isNavOpen]);

	const animateThemeToggle = useCallback((buttonEl: HTMLButtonElement | null) => {
		const newTheme = theme === 'dark' ? 'light' : 'dark';

		if (!buttonEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setTheme(newTheme);
			return;
		}

		gsap.killTweensOf(buttonEl);

		const tl = gsap.timeline();
		tl.to(buttonEl, {
			scale: 0,
			rotation: 90,
			duration: 0.2,
			ease: 'power2.in',
			onComplete: () => setTheme(newTheme),
		});
		tl.to(buttonEl, {
			scale: 1,
			rotation: 0,
			duration: 0.5,
			ease: 'elastic.out(1, 0.5)',
		});
	}, [theme, setTheme]);

	const handleThemeHoverEnter = useCallback((buttonEl: HTMLButtonElement | null) => {
		if (!buttonEl) return;
		gsap.to(buttonEl, { scale: 1.15, duration: 0.2, ease: 'power2.out' });
	}, []);

	const handleThemeHoverLeave = useCallback((buttonEl: HTMLButtonElement | null) => {
		if (!buttonEl) return;
		gsap.to(buttonEl, { scale: 1, duration: 0.2, ease: 'power2.out' });
	}, []);

	return (
		<header className={`flex justify-center w-full top-0`}>
			<nav className="flex justify-between items-center py-2 lg:py-6 px-8 w-full max-w-300">
				<TransitionLink className="flex items-center cursor-pointer" href={'/'}>
            <div className="font-semibold items-center">
				<Image
					src="/home/tenzin_thosam_himalaya_m.svg"
					alt="Tenzin Thosam"
					width={180}
					height={0}
					priority
					className="dark:invert"
					style={{ height: 'auto' }}
				/>
            </div>
				</TransitionLink>

				{/* What we see on larger screen */}
				<div className="lg:flex hidden gap-12 text-md items-center">
					{NAV_LINKS.map((link) => (
						<TransitionLink href={link.href} key={link.key}
							  className="font-medium hover:text-text-subdued py-3 md:py-6">
							{link.label}
						</TransitionLink>
					))}
					<div className="flex items-center gap-2">
					<button
						onClick={() => setIsSearchOpen(true)}
						className="p-2 rounded-lg hover:bg-bg-highlight cursor-pointer"
						aria-label="Search"
					>
						<FiSearch className="text-xl" />
					</button>
					{/* Theme toggle - desktop */}
					{mounted && (
						<button
							ref={desktopThemeRef}
							onClick={() => animateThemeToggle(desktopThemeRef.current)}
							onMouseEnter={() => handleThemeHoverEnter(desktopThemeRef.current)}
							onMouseLeave={() => handleThemeHoverLeave(desktopThemeRef.current)}
							className="p-2 rounded-lg hover:bg-bg-highlight cursor-pointer"
							aria-label="Toggle dark mode"
						>
							{theme === 'dark' ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
						</button>
					)}
					</div>
				</div>

				<div className="flex items-center gap-2 lg:hidden">
					<button
						onClick={() => setIsSearchOpen(true)}
						className="p-2 rounded-lg hover:bg-bg-highlight cursor-pointer"
						aria-label="Search"
					>
						<FiSearch className="text-xl" />
					</button>
					{/* Theme toggle - mobile */}
					{mounted && (
						<button
							ref={mobileThemeRef}
							onClick={() => animateThemeToggle(mobileThemeRef.current)}
							onMouseEnter={() => handleThemeHoverEnter(mobileThemeRef.current)}
							onMouseLeave={() => handleThemeHoverLeave(mobileThemeRef.current)}
							className="p-2 rounded-lg hover:bg-bg-highlight cursor-pointer"
							aria-label="Toggle dark mode"
						>
							{theme === 'dark' ? <FiSun className="text-xl" /> : <FiMoon className="text-xl" />}
						</button>
					)}

					{/* Navbar button */}
					{/* Check out globals.css for hamburger transition */}
					<input
						type="checkbox"
						name="hamburger"
						id="hamburger"
						className="peer"
						hidden
						checked={isNavOpen}
						onChange={toggleNav}
					/>
					<label
						htmlFor="hamburger"
						className={`peer-checked:hamburger block z-50 p-6 -mr-6 cursor-pointer relative`}
					>
						<div
							className={`m-auto h-0.5 w-6 rounded-xs bg-text-primary transition duration-300`}
						></div>
						<div
							className={`m-auto mt-2 h-0.5 w-6 rounded-xs bg-text-primary transition duration-300`}
						></div>
					</label>
				</div>
			</nav>

			{/* Mobile Navbar — always rendered, visibility controlled by GSAP */}
			<div
				ref={mobileMenuRef}
				className="fixed left-0 top-0 w-full h-dvh origin-top bg-bg-base text-text-primary py-8 px-8 z-10"
				style={{ opacity: 0, visibility: 'hidden' }}
			>
				<div className="flex h-full flex-col">
					<div
						ref={navItemsRef}
						className="flex justify-center flex-col items-center h-full">
						{NAV_LINKS.map((link) => {
							return (
								<div key={link.key}>
									<TransitionLink className={styles.project} href={link.href}
										  onClick={toggleNav}>
										<div className="text-xl">
											{link.label}
										</div>
									</TransitionLink>
								</div>
							);
						})}
					</div>
				</div>
			</div>
			<Search items={searchItems} open={isSearchOpen} setOpen={setIsSearchOpen} />
		</header>
	);
};

export default Navbar;
