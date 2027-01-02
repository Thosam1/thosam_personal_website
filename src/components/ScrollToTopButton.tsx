"use client"
import React, { useState, useEffect, useRef, useCallback } from "react";
import { FaRocket } from "react-icons/fa";
import { gsap, prefersReducedMotion } from "@/animations/gsapAnimations";

const RING_RADIUS = 25;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const ScrollToTopButton: React.FC = () => {
	const [isVisible, setIsVisible] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const flameRef = useRef<HTMLSpanElement>(null);
	const progressRef = useRef<SVGCircleElement>(null);
	const flameTweenRef = useRef<gsap.core.Tween | null>(null);
	const isAnimating = useRef(false);

	// Scroll + resize listener with direct progress ring update
	useEffect(() => {
		const updatePosition = () => {
			const y = window.pageYOffset;
			setIsVisible(y > 100);

			if (progressRef.current) {
				const docHeight = document.documentElement.scrollHeight;
				const winHeight = window.innerHeight;
				const scrollable = docHeight - winHeight;
				const pct = scrollable > 0 ? Math.min(y / scrollable, 1) : 0;
				progressRef.current.setAttribute(
					"stroke-dashoffset",
					String(CIRCUMFERENCE * (1 - pct))
				);
			}
		};

		window.addEventListener("scroll", updatePosition, { passive: true });
		window.addEventListener("resize", updatePosition, { passive: true });
		return () => {
			window.removeEventListener("scroll", updatePosition);
			window.removeEventListener("resize", updatePosition);
		};
	}, []);

	// Cleanup flame tween on unmount
	useEffect(() => {
		return () => {
			if (flameTweenRef.current) {
				flameTweenRef.current.kill();
			}
		};
	}, []);

	// autoAlpha also makes the hidden button unclickable
	const appear = useCallback(() => {
		gsap.fromTo(containerRef.current,
			{ y: prefersReducedMotion() ? 0 : 40, autoAlpha: 0, scale: 1 },
			{ y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out", overwrite: true }
		);
	}, []);

	// Enter and leave while scrolling by hand
	useEffect(() => {
		if (!containerRef.current || isAnimating.current) return;
		gsap.killTweensOf(containerRef.current);
		if (isVisible) {
			appear();
		} else {
			gsap.to(containerRef.current, { autoAlpha: 0, duration: 0.2 });
		}
	}, [isVisible, appear]);

	// Hover animations — target buttonRef (ring stays static)
	const handleMouseEnter = useCallback(() => {
		if (!buttonRef.current || isAnimating.current || prefersReducedMotion()) return;
		gsap.to(buttonRef.current, {
			scale: 1.2,
			duration: 0.2,
			ease: "power2.out",
		});

		// Flame appears and pulses
		if (flameRef.current) {
			gsap.to(flameRef.current, {
				opacity: 1,
				duration: 0.15,
				ease: "power2.out",
			});
			flameTweenRef.current = gsap.to(flameRef.current, {
				scaleY: 1.3,
				scaleX: 0.85,
				duration: 0.3,
				ease: "sine.inOut",
				yoyo: true,
				repeat: -1,
				transformOrigin: "top center",
			});
		}
	}, []);

	const handleMouseLeave = useCallback(() => {
		if (!buttonRef.current || isAnimating.current) return;
		gsap.to(buttonRef.current, {
			scale: 1,
			duration: 0.2,
			ease: "power2.out",
		});

		// Flame fades out
		if (flameTweenRef.current) {
			flameTweenRef.current.kill();
			flameTweenRef.current = null;
		}
		if (flameRef.current) {
			gsap.to(flameRef.current, {
				opacity: 0,
				scaleY: 1,
				scaleX: 1,
				duration: 0.15,
				ease: "power2.in",
			});
		}
	}, []);

	// Click: fly up animation, then scroll — target containerRef
	const scrollToTop = useCallback(() => {
		if (!containerRef.current) return;
		// The button disappears, so the keyboard goes on from the top too
		document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
		if (prefersReducedMotion()) return window.scrollTo({ top: 0 });
		isAnimating.current = true;

		// Kill flame pulse
		if (flameTweenRef.current) {
			flameTweenRef.current.kill();
			flameTweenRef.current = null;
		}

		// Brief flame burst before launch
		if (flameRef.current) {
			gsap.to(flameRef.current, {
				opacity: 1,
				scaleY: 1.8,
				scaleX: 1.2,
				duration: 0.15,
				ease: "power2.out",
			});
		}

		// The browser flies it, not GSAP: in Low Power Mode Safari runs JavaScript animations at 30 frames per second
		const container = containerRef.current;
		gsap.killTweensOf(container);
		const flight = container.animate(
			[{ transform: "none", opacity: 1 }, { transform: "translateY(-400px) scale(1.5)", opacity: 0 }],
			{ duration: 800, easing: "cubic-bezier(0.55, 0.055, 0.675, 0.19)", fill: "forwards" }
		);
		flight.onfinish = () => {
			gsap.set(container, { autoAlpha: 0 });
			flight.cancel();
			isAnimating.current = false;
			// Someone who stopped the ride halfway gets the rocket back
			gsap.delayedCall(0.6, () => { if (buttonRef.current && window.scrollY > 100) appear(); });
			// Reset for next appearance
			if (buttonRef.current) {
				gsap.set(buttonRef.current, { scale: 1 });
			}
			if (flameRef.current) {
				gsap.set(flameRef.current, { opacity: 0, scaleY: 1, scaleX: 1 });
			}
		};

		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [appear]);

	return (
		<div className="fixed bottom-4 right-4 z-20 lg:bottom-12 lg:right-24">
			<div
				ref={containerRef}
				className="relative inline-flex items-center justify-center will-change-transform"
				style={{ opacity: 0, visibility: "hidden" }}
			>
				{/* Progress ring */}
				<svg
					className="absolute w-14 h-14 -top-1 -left-1 pointer-events-none"
					viewBox="0 0 56 56"
					style={{ transform: "rotate(-90deg)" }}
				>
					<circle
						cx="28"
						cy="28"
						r={RING_RADIUS}
						fill="none"
						stroke="currentColor"
						strokeWidth="2.5"
						className="text-white/10"
					/>
					<circle
						ref={progressRef}
						cx="28"
						cy="28"
						r={RING_RADIUS}
						fill="none"
						stroke="var(--color-accent)"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeDasharray={CIRCUMFERENCE}
						strokeDashoffset={CIRCUMFERENCE}
					/>
				</svg>

				{/* Button */}
				<button
					ref={buttonRef}
					onClick={scrollToTop}
					aria-label="Back to the top"
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					className="relative flex items-center justify-center w-12 h-12 bg-blue-950 text-slate-200 rounded-full shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
				>
					<FaRocket aria-hidden style={{ transform: "rotate(-45deg)" }} />
					{/* Rocket flame */}
					<span
						ref={flameRef}
						className="absolute pointer-events-none"
						style={{ bottom: "2px", left: "50%", transform: "translateX(-50%)", width: "14px", height: "20px", opacity: 0 }}
					>
						<span
							className="absolute inset-0 rounded-full"
							style={{
								background: "radial-gradient(ellipse at center, rgba(251,146,60,0.9) 0%, rgba(251,146,60,0.4) 40%, transparent 70%)",
								filter: "blur(3px)",
							}}
						/>
						<span
							className="absolute rounded-full"
							style={{
								top: "20%",
								left: "25%",
								width: "50%",
								height: "40%",
								background: "radial-gradient(ellipse at center, rgba(254,243,199,0.95) 0%, rgba(251,191,36,0.7) 60%, transparent 100%)",
								filter: "blur(1px)",
							}}
						/>
					</span>
				</button>
			</div>
		</div>
	);
};

export default ScrollToTopButton;
