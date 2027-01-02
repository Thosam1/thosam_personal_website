'use client'

import { useId, useRef, useState } from 'react'
import { FULL_NAME } from '@/constants'
import { prefersReducedMotion } from '@/animations/gsapAnimations'
import { INK, PEN } from './signaturePaths'

const WRITING_TIME = 1500

/** The logo. It is written again when someone points at it or taps it: thick invisible strokes uncover the ink. */
export default function Signature() {
	const id = useId()
	const busy = useRef(false)
	const pen = useRef<SVGGElement>(null)
	const [writing, setWriting] = useState(false)

	const write = async () => {
		if (busy.current || prefersReducedMotion() || !pen.current) return
		busy.current = true
		// Every stroke gets as much time as it is long, so the pen keeps its speed
		const strokes = [...pen.current.children] as SVGPathElement[]
		const lengths = strokes.map((stroke) => stroke.getTotalLength())
		const all = lengths.reduce((sum, length) => sum + length, 0)
		let delay = 0
		const running = strokes.map((stroke, index) => {
			const duration = (lengths[index] / all) * WRITING_TIME
			const animation = stroke.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, delay, fill: 'both' })
			delay += duration
			return animation
		})
		setWriting(true)
		await Promise.allSettled(running.map((animation) => animation.finished))
		setWriting(false)
		running.forEach((animation) => animation.cancel())
		busy.current = false
	}

	return (
		<svg viewBox="0 0 94 25" width={180} role="img" aria-label={FULL_NAME} onPointerEnter={write} className="h-auto max-w-full text-black dark:text-white">
			<mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="94" height="25">
				<g ref={pen} transform="scale(0.05875)" fill="none" stroke="#fff" strokeWidth="44">
					{PEN.map((d) => <path key={d} d={d} pathLength="1" strokeDasharray="1 2" />)}
				</g>
			</mask>
			{/* The whole area reacts, not only the thin strokes */}
			<rect width="94" height="25" fill="transparent" />
			{/* A faint trace stays, so the logo is never gone */}
			{writing && <path d={INK} fill="currentColor" opacity="0.15" />}
			<path d={INK} fill="currentColor" mask={writing ? `url(#${id})` : undefined} />
		</svg>
	)
}
