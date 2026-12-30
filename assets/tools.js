(() => {
  const de = document.documentElement.lang === 'de';
  const link = document.querySelector('.language .switch');
  if (link) {
    // Match the visible section even when it was reached by scrolling.
    const target = link.getAttribute('href');
    const sections = [...document.querySelectorAll('section[id], main h2[id]')];
    const sync = () => {
      const current = sections.filter(el => el.getBoundingClientRect().top <= 110).pop();
      link.setAttribute('href', target + (current ? '#' + current.id : ''));
    };
    window.addEventListener('scroll', sync, {passive:true});
    window.addEventListener('pageshow', sync);
  }

  const images = document.querySelectorAll('.hsa-panel img, main figure img, main img.cover');
  if (!images.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'viewer';
  dialog.setAttribute('aria-label', de ? 'Abbildung' : 'Figure');
  dialog.innerHTML = `
    <header>
      <button aria-label="${de ? 'Verkleinern' : 'Zoom out'}">−</button>
      <button aria-label="${de ? 'Einpassen' : 'Fit to view'}">100%</button>
      <button aria-label="${de ? 'Vergrößern' : 'Zoom in'}">+</button>
      <button autofocus>${de ? 'Schließen' : 'Close'}</button>
    </header>
    <div class="canvas" tabindex="0"><img alt=""></div>
    <p hidden>${de ? 'Zum Verschieben über die Grafik wischen.' : 'Swipe across the figure to pan.'}</p>`;
  document.body.append(dialog);
  const [less, reset, more, close] = dialog.querySelectorAll('button');
  const canvas = dialog.querySelector('.canvas');
  const picture = canvas.querySelector('img');
  let scale = 1, ratio;
  function zoom(next, initial = false) {
    const x = (canvas.scrollLeft + canvas.clientWidth / 2) / canvas.scrollWidth;
    const y = (canvas.scrollTop + canvas.clientHeight / 2) / canvas.scrollHeight;
    scale = Math.max(1, Math.min(5, next));
    const fit = Math.min(canvas.clientWidth, canvas.clientHeight * ratio);
    picture.style.width = fit * scale + 'px';
    canvas.scrollLeft = initial ? 0 : canvas.scrollWidth * x - canvas.clientWidth / 2;
    canvas.scrollTop = initial ? 0 : canvas.scrollHeight * y - canvas.clientHeight / 2;
    reset.textContent = Math.round(scale * 100) + '%';
    dialog.querySelector('p').hidden = fit * scale <= canvas.clientWidth;
    less.disabled = scale === 1;
    more.disabled = scale === 5;
  }
  less.onclick = () => zoom(scale - 0.5);
  more.onclick = () => zoom(scale + 0.5);
  reset.onclick = () => zoom(1);
  close.onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  window.addEventListener('resize', () => { if (dialog.open) zoom(scale); });
  images.forEach(img => {
    const anchor = document.createElement('a');
    anchor.className = 'diagram';
    anchor.href = img.src;
    const label = document.createElement('span');
    label.textContent = de ? 'Abbildung vergrößern' : 'Enlarge figure';
    img.replaceWith(anchor);
    anchor.append(img, label);
    if (!dialog.showModal) return;
    anchor.setAttribute('aria-haspopup', 'dialog');
    anchor.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      picture.src = img.src;
      picture.alt = img.alt;
      ratio = img.naturalWidth / img.naturalHeight || img.width / img.height;
      picture.style.aspectRatio = ratio;
      dialog.showModal();
      zoom(canvas.clientWidth < 650 ? 2 : 1, true);
    };
  });
})();
