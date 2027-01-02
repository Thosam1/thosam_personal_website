import type { Metadata } from 'next'
import ArrowLink from '@/components/ArrowLink'
import { FULL_NAME } from '@/constants'
import MainLayout from './(main)/layout'

export const metadata: Metadata = { title: `Page not found | ${FULL_NAME}`, alternates: { canonical: null } }

export default function NotFound() {
    return (
        <MainLayout>
            <div className="mx-auto max-w-3xl px-6 pb-16 pt-20">
                <h1 className="pb-4 text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">Page not found</h1>
                <ArrowLink href="/">Back to the homepage</ArrowLink>
            </div>
        </MainLayout>
    )
}
