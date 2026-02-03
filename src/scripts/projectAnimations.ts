/**
 * Project scroll animation system
 * Animates project sections based on scroll position
 */

export function initializeProjectAnimations(): void {
	const projectSections = document.querySelectorAll('.project-section');

	const updateProjectAnimations = (): void => {
		projectSections.forEach((section) => {
			const rect = section.getBoundingClientRect();
			const windowHeight = window.innerHeight;
			const sectionMiddle = rect.top + rect.height / 2;
			const distanceFromCenter = Math.abs(windowHeight / 2 - sectionMiddle);
			const maxDistance = windowHeight;
			const progress = Math.max(0, Math.min(1, 1 - distanceFromCenter / maxDistance));

			const projectInfo = section.querySelector('.project-info');
			const mainImageContainers = section.querySelectorAll('.project-image-container.main');
			const sideImagesGrid = section.querySelector('.side-images-grid');
			const sideImageContainers = section.querySelectorAll('.side-images-grid .project-image-container.side');

			if (rect.top < windowHeight && rect.bottom > 0) {
				animateProjectInfo(projectInfo, progress);
				animateMainImages(mainImageContainers, progress);
				animateSideImagesGrid(sideImagesGrid, sideImageContainers, mainImageContainers.length, progress);
			}
		});
	};

	let ticking = false;
	const onScroll = (): void => {
		if (!ticking) {
			globalThis.requestAnimationFrame(() => {
				updateProjectAnimations();
				ticking = false;
			});
			ticking = true;
		}
	};

	globalThis.addEventListener('scroll', onScroll, { passive: true });
	updateProjectAnimations();
}

function animateProjectInfo(projectInfo: Element | null, progress: number): void {
	if (!projectInfo) return;
	
	const infoTranslateY = (1 - progress) * 30;
	const infoOpacity = progress;

	(projectInfo as HTMLElement).style.opacity = String(infoOpacity);
	(projectInfo as HTMLElement).style.transform = `translateY(-${infoTranslateY}px)`;
}

function animateMainImages(mainImageContainers: NodeListOf<Element>, progress: number): void {
	mainImageContainers.forEach((container, index) => {
		const imageElement = container.querySelector('.project-image');
		const totalMainImages = mainImageContainers.length;

		const imageStartProgress = index / (totalMainImages + 2);
		const imageEndProgress = (index + 1.5) / (totalMainImages + 2);
		const imageProgress = Math.max(0, Math.min(1, 
			(progress - imageStartProgress) / (imageEndProgress - imageStartProgress)
		));

		const containerOpacity = imageProgress;
		const containerTranslateY = (1 - imageProgress) * 50;
		const containerScale = 0.95 + (imageProgress * 0.05);

		(container as HTMLElement).style.opacity = String(containerOpacity);
		(container as HTMLElement).style.transform = `translateY(${containerTranslateY}px) scale(${containerScale})`;

		if (imageElement) {
			const imageScale = 1.05 - (0.05 * imageProgress);
			(imageElement as HTMLElement).style.transform = `scale(${imageScale})`;
		}
	});
}

function animateSideImagesGrid(
	sideImagesGrid: Element | null, 
	sideImageContainers: NodeListOf<Element>,
	mainImageCount: number,
	progress: number
): void {
	if (!sideImagesGrid) return;

	const gridStartProgress = mainImageCount / (mainImageCount + 2);
	const gridEndProgress = (mainImageCount + 1.5) / (mainImageCount + 2);
	const gridProgress = Math.max(0, Math.min(1, 
		(progress - gridStartProgress) / (gridEndProgress - gridStartProgress)
	));
	
	const gridOpacity = gridProgress;
	const gridTranslateY = (1 - gridProgress) * 50;
	const gridScale = 0.95 + (gridProgress * 0.05);
	
	(sideImagesGrid as HTMLElement).style.opacity = String(gridOpacity);
	(sideImagesGrid as HTMLElement).style.transform = `translateY(${gridTranslateY}px) scale(${gridScale})`;
	
	// Animate individual side images with zoom effect
	sideImageContainers.forEach((container) => {
		const imageElement = container.querySelector('.project-image');
		
		if (imageElement) {
			const imageScale = 1.05 - (0.05 * gridProgress);
			(imageElement as HTMLElement).style.transform = `scale(${imageScale})`;
		}
	});
}
