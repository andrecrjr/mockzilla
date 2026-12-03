import { Card } from '@/components/ui/card';

const responseExample = [
	'GET /api/mock/catalog/users/42',
	'',
	JSON.stringify(
		{
			id: '{{faker.string.uuid()}}',
			name: '{{faker.person.fullName()}}',
			email: '{{faker.internet.email()}}',
		},
		null,
		2,
	),
].join('\n');

const serverDetails = [
	{
		title: 'Persistent storage',
		description: 'Keep folders, endpoints, and responses in PostgreSQL.',
	},
	{
		title: 'Static and generated responses',
		description:
			'Return JSON or text, or generate values with JSON Schema and Faker.',
	},
	{
		title: 'Wildcard routes and MCP',
		description: 'Reuse route definitions and manage mocks from MCP clients.',
	},
];

export function HttpServer() {
	return (
		<section
			id="server"
			className="scroll-mt-20 border-t border-border/60 py-16 md:py-20"
		>
			<div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
				<div>
					<p className="text-sm font-medium text-primary">Self-hosted server</p>
					<h2 className="mt-2 text-3xl font-bold text-foreground">
						Mockzilla HTTP Server
					</h2>
					<p className="mt-4 max-w-xl text-muted-foreground">
						Serve configured responses from your own Docker host. Add an
						endpoint once, then use its mock URL from your app or test suite.
					</p>
					<ul className="mt-6 divide-y divide-border/70">
						{serverDetails.map((detail) => (
							<li key={detail.title} className="py-4 first:pt-0 last:pb-0">
								<h3 className="font-semibold text-foreground">
									{detail.title}
								</h3>
								<p className="mt-1 text-sm text-muted-foreground">
									{detail.description}
								</p>
							</li>
						))}
					</ul>
				</div>

				<Card className="mockzilla-border overflow-hidden bg-card/50">
					<div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 text-sm">
						<span className="font-medium text-foreground">
							Response template
						</span>
						<span className="text-xs text-muted-foreground">JSON + Faker</span>
					</div>
					<pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-foreground">
						{responseExample}
					</pre>
				</Card>
			</div>
		</section>
	);
}
