document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            blogCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                } else {
                    card.style.display = 'none';
                    card.style.opacity = '0';
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
{
  const root = document.documentElement;
  root.classList.add('custom-scroll');
  const thumb = document.createElement('div');
  thumb.id = 'scroll-thumb';
  document.body.appendChild(thumb);

  let startY = 0, startScroll = 0;

  const sizes = () => {
    const view = root.clientHeight;
    const full = root.scrollHeight;
    const size = Math.max(view * view / full, 40);
    return { view, full, size };
  };

  const update = () => {
    const { view, full, size } = sizes();
    thumb.style.display = full > view ? 'block' : 'none';
    thumb.style.height = size + 'px';
    const y = full > view ? scrollY / (full - view) * (view - size) : 0;
    thumb.style.transform = `translateY(${y}px)`;
  };

  thumb.addEventListener('pointerdown', e => {
    e.preventDefault();
    thumb.setPointerCapture(e.pointerId);
    startY = e.clientY;
    startScroll = scrollY;
  });

  thumb.addEventListener('pointermove', e => {
    if (!thumb.hasPointerCapture(e.pointerId)) return;
    const { view, full, size } = sizes();
    const top = startScroll + (e.clientY - startY) * (full - view) / (view - size);
    window.scrollTo({ top, behavior: 'instant' });
  });

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  new ResizeObserver(update).observe(document.body);
  update();
}

if (window.matchMedia('(pointer: fine)').matches) {
  const pointer = document.createElement('div');
  pointer.id = 'drawn-cursor';
  document.body.appendChild(pointer);

  const move = e => {
    if (e.pointerType === 'touch') return;
    document.documentElement.classList.add('drawn-cursor');
    pointer.style.visibility = 'visible';
    pointer.style.transform = `translate(${e.clientX - 3.5}px, ${e.clientY - 3.5}px)`;
  };

  addEventListener('pointermove', move);
  addEventListener('pointerdown', move);
  document.addEventListener('pointerout', e => {
    if (!e.relatedTarget) pointer.style.visibility = 'hidden';
  });
}
});