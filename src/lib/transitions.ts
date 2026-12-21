const pageAnimations = () => {
    return document.getAnimations().filter((animation) => {
        return animation.effect instanceof KeyframeEffect && animation.effect.pseudoElement?.startsWith("::view-transition");
    });
};

export const finishTransition = () => {
    for (const animation of pageAnimations()) {
        animation.finish();
    }
};

export const transitionEnd = async () => {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await Promise.allSettled(pageAnimations().map((animation) => animation.finished));
};
