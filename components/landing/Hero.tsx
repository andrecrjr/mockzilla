'use client';

import { ArrowRight, Terminal } from 'lucide-react';
import Image from 'next/image';
import { DynamicHeadline } from '@/components/landing/DynamicHeadline';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export function Hero() {
	return (
		<section
			id="overview"
			className="relative isolate overflow-hidden py-16 md:py-24"
		>
			<div
				aria-hidden="true"
				className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"
			/>
			<div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
				<div>
					<div className="mb-6 inline-flex items-center gap-2 rounded-full border mockzilla-border bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
						<Terminal aria-hidden="true" className="h-3.5 w-3.5" />
						Open-source API mocking
					</div>
					<h1 className="max-w-2xl text-4xl font-bold tracking-tight text-foreground md:text-5xl xl:text-6xl">
						<DynamicHeadline />
					</h1>
					<p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
						Create static, schema-generated, and stateful API responses. Serve
						them with Docker, intercept browser requests in Chrome, or manage
						mocks with the CLI and MCP-compatible clients.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<a href="#server">
							<Button size="lg" className="gap-2">
								Start with Docker
								<ArrowRight aria-hidden="true" className="h-4 w-4" />
							</Button>
						</a>
						<a
							href="https://chromewebstore.google.com/detail/gpbfcijfelgnaabjodgifeopbmnbjpnk/preview"
							target="_blank"
							rel="noopener noreferrer"
						>
							<Button size="lg" variant="outline" className="mockzilla-border">
								Install Chrome extension
							</Button>
						</a>
					</div>
					<p className="mt-5 text-sm text-muted-foreground">
						Self-hosted server · Open source · Optional browser interception
					</p>
				</div>

				<div>
					<Card className="mockzilla-border relative overflow-hidden bg-card/80 p-2 shadow-2xl shadow-primary/10 backdrop-blur-sm">
						<div className="flex items-center gap-2 px-3 py-2.5">
							<span
								aria-hidden="true"
								className="h-2.5 w-2.5 rounded-full bg-red-500"
							/>
							<span
								aria-hidden="true"
								className="h-2.5 w-2.5 rounded-full bg-yellow-500"
							/>
							<span
								aria-hidden="true"
								className="h-2.5 w-2.5 rounded-full bg-green-500"
							/>
							<span className="ml-2 text-xs font-medium text-muted-foreground">
								Mock editor · Advanced matching
							</span>
						</div>
						<Image
							src="/images/landing/mock-editor-dark.png"
							alt="Mockzilla mock editor in dark mode, showing a wildcard endpoint with specific product responses and a fallback."
							width={1920}
							height={1080}
							priority
							unoptimized
							className="h-auto w-full rounded-md border border-border/70"
						/>
					</Card>
					<p className="mt-3 text-center text-xs text-muted-foreground">
						Wildcard matching with specific responses and a fallback
					</p>
				</div>
			</div>
		</section>
	);
}
