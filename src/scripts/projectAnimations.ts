/**
 * Project scroll animation system
 * Animates project sections based on scroll position
 */

// Animation constants
const VIEWPORT_THRESHOLDS = {
	ENTER_START: 0.3,  // Start animation when section is 30% from bottom
	ENTER_END: 1,      // Full visibility at top of viewport
	EXIT_START: -0.3,  // Start fading when 30% has scrolled past
	EXIT_END: -1       // Complete fade when fully past
} as const;

const ANIMATION_VALUES = {
	TEXT_TRANSLATE: 30,
	IMAGE_TRANSLATE: 50,
	SCALE_MIN: 0.95,
	SCALE_MAX: 1,
	IMAGE_SCALE_START: 1.05
} as const;

/**
 * Calculate animation progress based on scroll position
 */
function calculateProgress(rect: DOMRect, windowHeight: number): number {
	const enterStart = windowHeight * (1 - VIEWPORT_THRESHOLDS.ENTER_START);
	const enterEnd = windowHeight * (1 - VIEWPORT_THRESHOLDS.ENTER_END);
	const enterRange = Math.max(1, enterStart - enterEnd);
	const enterProgress = Math.max(0, Math.min(1, (enterStart - rect.top) / enterRange));

	const exitStart = -rect.height * Math.abs(VIEWPORT_THRESHOLDS.EXIT_START);
	const exitEnd = -rect.height * Math.abs(VIEWPORT_THRESHOLDS.EXIT_END);
	const exitRange = Math.max(1, exitStart - exitEnd);
	const exitT = (exitStart - rect.top) / exitRange;
	const exitProgress = Math.max(0, Math.min(1, 1 - exitT));

	const linearProgress = Math.min(enterProgress, exitProgress);
	return linearProgress * linearProgress * (3 - 2 * linearProgress);
}

/**
 * Calculate staggered progress for sequential animations
 */
function calculateStaggeredProgress(
	progress: number,
	index: number,
	total: number
): number {
	const startProgress = index / (total + 2);
	const endProgress = (index + 1.5) / (total + 2);
	return Math.max(0, Math.min(1, 
		(progress - startProgress) / (endProgress - startProgress)
	));
}

/**
 * Apply transform styles to element
 */
function applyTransform(
	element: HTMLElement,
	opacity: number,
	translateY: number,
	scale: number = 1
): void {
	element.style.opacity = String(opacity);
	element.style.transform = `translateY(${translateY}px) scale(${scale})`;
}

export function initializeProjectAnimations(): void {
	const projectSections = document.querySelectorAll('.project-section');
	if (!projectSections.length) return;

	const updateProjectAnimations = (): void => {
		const windowHeight = globalThis.innerHeight;
		
		projectSections.forEach((section) => {
			const rect = section.getBoundingClientRect();
			
			const progress = calculateProgress(rect, windowHeight);
			
			// Animate text info
			const projectInfo = section.querySelector<HTMLElement>('.project-info');
			if (projectInfo) {
				applyTransform(
					projectInfo,
					progress,
					(1 - progress) * -ANIMATION_VALUES.TEXT_TRANSLATE
				);
			}

			// Animate main images sequentially
			const mainImages = section.querySelectorAll<HTMLElement>('.project-image-container.main');
			mainImages.forEach((container, index) => {
				const imageProgress = calculateStaggeredProgress(progress, index, mainImages.length);
				applyTransform(
					container,
					imageProgress,
					(1 - imageProgress) * ANIMATION_VALUES.IMAGE_TRANSLATE,
					ANIMATION_VALUES.SCALE_MIN + imageProgress * (ANIMATION_VALUES.SCALE_MAX - ANIMATION_VALUES.SCALE_MIN)
				);
				
				// Inner image zoom
				const image = container.querySelector<HTMLElement>('.project-image');
				if (image) {
					const imageScale = ANIMATION_VALUES.IMAGE_SCALE_START - (0.05 * imageProgress);
					image.style.transform = `scale(${imageScale})`;
				}
			});
			
			// Animate side images grid as a unit
			const sideGrid = section.querySelector<HTMLElement>('.side-images-grid');
			if (sideGrid) {
				const gridProgress = progress;
				applyTransform(
					sideGrid,
					gridProgress,
					(1 - gridProgress) * ANIMATION_VALUES.IMAGE_TRANSLATE,
					ANIMATION_VALUES.SCALE_MIN + gridProgress * (ANIMATION_VALUES.SCALE_MAX - ANIMATION_VALUES.SCALE_MIN)
				);
				
				// Inner image zoom for side images
				const sideImages = sideGrid.querySelectorAll<HTMLElement>('.project-image');
				const imageScale = ANIMATION_VALUES.IMAGE_SCALE_START - (0.05 * gridProgress);
				sideImages.forEach(image => {
					image.style.transform = `scale(${imageScale})`;
				});
			}
		});
	};

	// Throttled scroll handler using requestAnimationFrame
	let ticking = false;
	const onScroll = (): void => {
		if (ticking) return;
		ticking = true;
		globalThis.requestAnimationFrame(() => {
			updateProjectAnimations();
			ticking = false;
		});
	};

	globalThis.addEventListener('scroll', onScroll, { passive: true });
	updateProjectAnimations(); // Initial state
}
