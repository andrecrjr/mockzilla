const steps = [
	{
		number: '01',
		title: 'Create a folder',
		description: 'Group related endpoints under one folder path.',
	},
	{
		number: '02',
		title: 'Configure a mock',
		description:
			'Choose the method, route, status, and a static or generated response.',
	},
	{
		number: '03',
		title: 'Call the mock URL',
		description:
			'Send requests to /api/mock/<folder>/<path> from your app or test.',
	},
];

export function HowItWorks() {
	return (
		<section
			id="how-it-works"
			className="scroll-mt-20 border-b border-border/60 py-16 md:py-20"
		>
			<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
				<div className="mb-10 max-w-2xl">
					<h2 className="text-3xl font-bold text-foreground">
						From folder to response
					</h2>
					<p className="mt-3 text-muted-foreground">
						Define an endpoint once, then use its mock URL wherever you need it.
					</p>
				</div>

				<ol className="grid gap-8 md:grid-cols-3 md:gap-10">
					{steps.map((step) => (
						<li key={step.number} className="border-t border-border/70 pt-4">
							<span className="font-mono text-sm text-primary">
								{step.number}
							</span>
							<h3 className="mt-3 text-lg font-semibold text-foreground">
								{step.title}
							</h3>
							<p className="mt-2 text-sm leading-6 text-muted-foreground">
								{step.description}
							</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
