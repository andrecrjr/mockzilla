'use client';

import { useEffect, useState } from 'react';

const headlines = [
	'Test API behavior before the backend is ready.',
	'Serve predictable responses for every route.',
	'Try edge cases without changing your app.',
	'Model stateful flows without a live backend.',
	'Inspect your API mocks in the browser.',
];

export function DynamicHeadline() {
	const [headlineIndex, setHeadlineIndex] = useState(0);
	const [isFading, setIsFading] = useState(false);

	useEffect(() => {
		const interval = setInterval(() => {
			setIsFading(true);
			setTimeout(() => {
				setHeadlineIndex((prev) => {
					let newIndex: number;
					do {
						newIndex = Math.floor(Math.random() * headlines.length);
					} while (newIndex === prev);
					return newIndex;
				});
				setIsFading(false);
			}, 300);
		}, 7000);

		return () => clearInterval(interval);
	}, []);

	return (
		<span
			aria-live="off"
			className={`transition-opacity duration-300 ease-in-out ${
				isFading ? 'opacity-0' : 'opacity-100'
			}`}
		>
			{headlines[headlineIndex]}
		</span>
	);
}
