import Link from 'next/link';

export function MCPSection() {
	return (
		<section className="border-b border-border/60 py-16 md:py-20">
			<div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
				<div>
					<h2 className="text-3xl font-bold text-foreground">
						Use Mockzilla through MCP
					</h2>
					<p className="mt-4 max-w-xl text-muted-foreground">
						MCP clients can create, inspect, and update folders, mocks, and
						workflows through the Model Context Protocol.
					</p>
					<Link
						href="/docs"
						className="mt-6 inline-flex text-sm font-medium text-primary hover:underline"
					>
						MCP setup documentation →
					</Link>
				</div>

				<div className="border-t border-border/70 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
					<h3 className="text-sm font-semibold text-foreground">
						MCP endpoint
					</h3>
					<code className="mt-2 block overflow-x-auto rounded-md border border-border bg-muted/20 px-3 py-3 font-mono text-sm text-foreground">
						http://localhost:36666/api/mcp
					</code>
					<p className="mt-4 text-sm text-muted-foreground">
						Includes <code>manage_folders</code>, <code>manage_mocks</code>,{' '}
						<code>manage_scenarios</code>, and <code>workflow_control</code>.
					</p>
				</div>
			</div>
		</section>
	);
}
