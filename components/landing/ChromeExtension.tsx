const extensionFeatures = [
	{
		title: 'Intercept fetch and XMLHttpRequest',
		description: 'Apply mock responses to browser requests as they happen.',
	},
	{
		title: 'Choose a matching rule',
		description: 'Match exact URLs, wildcards, or regular expressions.',
	},
	{
		title: 'Return JSON or text',
		description: 'Set the status and response body for each rule.',
	},
	{
		title: 'Track and sync rules',
		description: 'See request hits and sync rules with the HTTP Server.',
	},
];

export function ChromeExtension() {
	return (
		<section
			id="extension"
			className="scroll-mt-20 border-y border-border/60 py-16 md:py-20"
		>
			<div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
				<div>
					<p className="text-sm font-medium text-primary">Browser extension</p>
					<h2 className="mt-2 text-3xl font-bold text-foreground">
						Mockzilla Chrome Extension
					</h2>
					<p className="mt-4 max-w-xl text-muted-foreground">
						Intercept requests from an existing frontend without changing its
						base URL. Use local rules while building the UI, then sync them with
						the HTTP Server when you need to share them.
					</p>
					<a
						href="https://chromewebstore.google.com/detail/gpbfcijfelgnaabjodgifeopbmnbjpnk/preview"
						target="_blank"
						rel="noopener noreferrer"
						className="mt-6 inline-flex font-medium text-primary hover:underline"
					>
						Install from Chrome Web Store →
					</a>
				</div>

				<ul className="grid gap-x-8 sm:grid-cols-2">
					{extensionFeatures.map((feature) => (
						<li key={feature.title} className="border-t border-border/70 py-4">
							<h3 className="font-semibold text-foreground">{feature.title}</h3>
							<p className="mt-1 text-sm text-muted-foreground">
								{feature.description}
							</p>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
