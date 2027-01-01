'use client'

import { useRef, useState } from 'react'
import { FaPause, FaPlay } from 'react-icons/fa'

const SPEEDS = [1, 1.5, 2]

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

export default function ListenButton({ src, title, minutes }: Readonly<{ src: string; title: string; minutes: number }>) {
    const audioRef = useRef<HTMLAudioElement>(null)
    const [started, setStarted] = useState(false)
    const [playing, setPlaying] = useState(false)
    const [speed, setSpeed] = useState(1)
    const [time, setTime] = useState(0)
    const [duration, setDuration] = useState(0)

    const label = playing ? 'Pause' : started ? 'Resume' : 'Listen'

    const toggle = () => {
        const audio = audioRef.current
        if (!audio) return
        setStarted(true)
        // A failed start, for example without internet, shows "Resume" again through onPause
        if (audio.paused) audio.play().catch(() => setPlaying(false))
        else audio.pause()
    }

    const changeSpeed = () => {
        const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length]
        setSpeed(next)
        if (audioRef.current) audioRef.current.playbackRate = next
    }

    const jump = (to: number) => {
        setTime(to)
        if (audioRef.current) audioRef.current.currentTime = to
    }

    return (
        <div className="pt-5 text-sm">
            <audio
                ref={audioRef}
                src={src}
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => { setStarted(false); jump(0) }}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                onDurationChange={(event) => setDuration(event.currentTarget.duration)}
            />
            <div className="flex max-w-md items-center gap-3">
                <button type="button" onClick={toggle} aria-label={`${label}: ${title}`} className={`flex flex-none cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${playing ? 'border-text-primary bg-text-primary text-bg-base' : 'border-border-default text-text-primary hover:border-accent hover:text-accent'}`}>
                    {playing ? <FaPause aria-hidden className="text-xs" /> : <FaPlay aria-hidden className="text-xs" />}
                    {label}
                </button>
                {!started && <span className="text-xs">{minutes} min · AI voice</span>}
                {started && <>
                    <button type="button" onClick={changeSpeed} aria-label={`Speed ${speed} times, change`} className="w-9 flex-none cursor-pointer rounded py-1 tabular-nums hover:text-accent focus-visible:outline-2 focus-visible:outline-accent">{speed}×</button>
                    <input
                        type="range"
                        min={0}
                        max={duration || 1}
                        step={1}
                        value={time}
                        onChange={(event) => jump(Number(event.target.value))}
                        aria-label="Position"
                        aria-valuetext={`${clock(time)} of ${clock(duration)}`}
                        className="h-1 min-w-0 flex-1 cursor-pointer accent-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    />
                    <span aria-hidden className="flex-none text-xs tabular-nums">{clock(time)} / {clock(duration)}</span>
                </>}
            </div>
        </div>
    )
}
