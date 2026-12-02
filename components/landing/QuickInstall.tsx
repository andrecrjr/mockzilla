'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

const dockerCommand =
	'docker run -d -p 36666:36666 -v mockzilla-data:/app/data --name mockzilla andrecrjr/mockzilla:latest';

export function QuickInstall() {
	const [copied, setCopied] = useState(false);

	const handleCopyDocker = () => {
		navigator.clipboard.writeText(dockerCommand);
		setCopied(true);
		toast.success('Copied!', {
			description: 'Docker command copied to clipboard',
		});
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<section className="border-y border-border/60 bg-muted/20 py-14 md:py-16">
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="mb-8 max-w-2xl">
					<h2 className="text-3xl font-bold text-foreground">Get started</h2>
					<p className="mt-3 text-muted-foreground">
						Run the server, use the CLI, or intercept requests in Chrome.
					</p>
				</div>

				<div className="grid gap-8 md:grid-cols-3 md:gap-8">
					<div className="border-t border-border/70 pt-5">
						<h3 className="font-semibold text-foreground">HTTP server</h3>
						<p className="mt-1 text-sm text-muted-foreground">
							Run the Docker image locally and keep mock data in a volume.
						</p>
						<code className="mt-4 block overflow-x-auto rounded-md border border-border bg-background px-3 py-3 font-mono text-xs leading-5 text-foreground">
							{dockerCommand}
						</code>
						<div className="mt-4 flex items-center gap-4">
							<Button
								variant="outline"
								size="sm"
								onClick={handleCopyDocker}
								className="gap-2"
							>
								{copied ? (
									<Check className="h-4 w-4" />
								) : (
									<Copy className="h-4 w-4" />
								)}
								Copy command
							</Button>
							<a
								href="https://hub.docker.com/r/andrecrjr/mockzilla"
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm text-muted-foreground hover:text-foreground hover:underline"
							>
								Docker image
							</a>
						</div>
					</div>

					<div id="cli" className="border-t border-border/70 pt-5">
						<h3 className="font-semibold text-foreground">Mockzilla CLI</h3>
						<p className="mt-1 text-sm text-muted-foreground">
							Manage folders and mocks from your terminal. Requires Node.js
							18.18 or newer; installed directly from GitHub.
						</p>
						<code className="mt-4 block overflow-x-auto rounded-md border border-border bg-background px-3 py-3 font-mono text-xs leading-5 text-foreground">
							bun install --global github:andrecrjr/mockzilla
						</code>
						<p className="mt-3 text-sm text-muted-foreground">
							Or with npm:{' '}
							<code className="font-mono text-xs text-foreground">
								npm install --global github:andrecrjr/mockzilla
							</code>
						</p>
						<a
							href="/docs/getting-started/cli"
							className="mt-3 inline-flex text-sm font-medium text-primary hover:underline"
						>
							CLI setup and usage →
						</a>
					</div>

					<div className="border-t border-border/70 pt-5">
						<h3 className="font-semibold text-foreground">Chrome extension</h3>
						<p className="mt-1 text-sm text-muted-foreground">
							Intercept frontend requests in your browser and manage rules
							without changing the app’s base URL.
						</p>
						<div className="mt-4 flex items-center gap-4">
							<a
								href="https://chromewebstore.google.com/detail/gpbfcijfelgnaabjodgifeopbmnbjpnk/preview"
								target="_blank"
								rel="noopener noreferrer"
								className="text-sm font-medium text-primary hover:underline"
							>
								Install from Chrome Web Store →
							</a>
							<a
								href="/docs"
								className="text-sm text-muted-foreground hover:text-foreground hover:underline"
							>
								Documentation
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
