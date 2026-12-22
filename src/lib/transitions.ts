export const transitionEnd = async () => {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const cover = document.querySelector(".curtain__cover");
    if (!cover) {
        return;
    }
    await Promise.allSettled(cover.getAnimations().map((animation) => animation.finished));
};
