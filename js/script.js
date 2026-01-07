document.addEventListener('DOMContentLoaded', function() {
    function handleNavClick(e) {
        const target = e.target;
        const isNext = target.classList.contains('next');
        const isPrev = target.classList.contains('prev');
        const isThumb = target.closest('.gallery a');

        // Clear all animation classes from all overlays first
        document.querySelectorAll('.overlay').forEach(o => {
            o.classList.remove('next-animation', 'prev-animation', 'zoom-animation');
        });

        let targetOverlay;

        if (isNext || isPrev) {
            const targetHash = target.hash;
            targetOverlay = document.querySelector(targetHash);
            if (targetOverlay) {
                const animationClass = isNext ? 'next-animation' : 'prev-animation';
                targetOverlay.classList.add(animationClass);
            }
        } else if (isThumb) {
            const targetHash = isThumb.hash;
            targetOverlay = document.querySelector(targetHash);
            if (targetOverlay) {
                targetOverlay.classList.add('zoom-animation');
            }
        }

        // Clean up the class after the animation is done
        if (targetOverlay) {
            targetOverlay.addEventListener('animationend', () => {
                targetOverlay.classList.remove('next-animation', 'prev-animation', 'zoom-animation');
            }, { once: true });
        }
    }

    document.body.addEventListener('click', handleNavClick);
});
