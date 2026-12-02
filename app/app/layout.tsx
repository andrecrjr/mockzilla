import { BookOpen } from 'lucide-react';
import Link from 'next/link';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import type React from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Button } from '@/components/ui/button';
import { MOCKZILLA_VERSION_LABEL } from '@/lib/version';

export default function AppLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<NuqsAdapter>
			<ThemeProvider>
				<nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50 m-2">
					<div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
						<div className="flex h-16 items-center justify-between">
							<div className="flex items-center gap-8">
								<Link
									href="/app"
									className="flex items-center gap-2 font-bold text-lg sm:gap-4 sm:text-xl"
								>
									<div className="flex h-10 w-12 items-center justify-center rounded-lg sm:w-20">
										<img
											src="/mockzilla-logo.png"
											alt="Mockzilla logo"
											className="h-10 w-full invert dark:filter-none sm:h-12"
										/>
									</div>
									<div className="flex items-center gap-2 sm:gap-3">
										<span className="text-foreground">Mockzilla</span>
										<span className="hidden rounded-full border border-border px-2 py-0.5 font-medium text-[0.7rem] text-muted-foreground min-[360px]:inline-flex">
											{MOCKZILLA_VERSION_LABEL}
										</span>
									</div>
								</Link>
								<div className="hidden md:block">
									<div className="flex items-baseline space-x-2">
										<Link
											href="/app"
											className="text-foreground/80 hover:text-foreground hover:bg-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
										>
											Mocks
										</Link>
										<Link
											href="/app/extension-data"
											className="text-foreground/80 hover:text-foreground hover:bg-accent px-3 py-2 rounded-md text-sm font-medium transition-colors"
										>
											Extension Sync
										</Link>
									</div>
								</div>
							</div>
							<div className="flex items-center gap-2">
								<Link href="/docs">
									<Button variant="ghost" size="sm" className="gap-2">
										<BookOpen className="h-4 w-4" />
										<span className="hidden sm:inline">Docs</span>
									</Button>
								</Link>
								<ThemeSwitcher />
							</div>
						</div>
					</div>
				</nav>
				{children}
			</ThemeProvider>
		</NuqsAdapter>
	);
}
