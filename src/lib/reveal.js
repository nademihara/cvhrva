export function reveal(node) {
    if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !('IntersectionObserver' in window)
    ) {
        node.classList.add('visible');
        return;
    }

    let fallback;
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                node.classList.add('visible');
                observer.disconnect();
                window.clearTimeout(fallback);
            }
        },
        { threshold: 0.1 },
    );

    observer.observe(node);
    fallback = window.setTimeout(() => {
        node.classList.add('visible');
        observer.disconnect();
    }, 1500);

    return {
        destroy() {
            observer.disconnect();
            window.clearTimeout(fallback);
        },
    };
}
