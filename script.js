const waveTexts = document.querySelectorAll('.celebration h1, .invitation-subtitle, .anniversary h2, .program h2, .photo-card figcaption, .closing p');

waveTexts.forEach((element) => {
  element.setAttribute('aria-label', element.textContent.replace(/\s+/g, ' ').trim());
  let position = 0;
  Array.from(element.childNodes).forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const fragment = document.createDocumentFragment();
    Array.from(node.textContent).forEach((character) => {
      if (character === ' ') {
        fragment.appendChild(document.createTextNode(character));
        return;
      }
      const letter = document.createElement('span');
      letter.className = 'wave-letter';
      letter.setAttribute('aria-hidden', 'true');
      letter.style.setProperty('--wave-delay', `${position * -0.08}s`);
      letter.textContent = character;
      fragment.appendChild(letter);
      position += 1;
    });
    node.replaceWith(fragment);
  });
});

const interactiveElements = document.querySelectorAll('.anniversary-image, .ministry-logo, .center-logo, .institution, .wellness-icon, .footer-image, .photo-card, .event-details, .program, .balloon');

interactiveElements.forEach((element) => {
  element.addEventListener('pointerdown', () => {
    element.classList.remove('is-touched');
    void element.offsetWidth;
    element.classList.add('is-touched');
  });
  element.addEventListener('animationend', (event) => {
    if (event.animationName === 'touch-pop') element.classList.remove('is-touched');
  });
});
