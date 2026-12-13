(() => {
    const loader = document.querySelector('.page-loader');

    if (!loader) {
        return;
    }

    const finishLoading = () => {
        window.setTimeout(() => {
            loader.classList.add('is-loaded');
            window.setTimeout(() => loader.remove(), 500);
        }, 650);
    };

    if (document.readyState === 'complete') {
        finishLoading();
    } else {
        window.addEventListener('load', finishLoading, { once: true });
    }
})();
