const waveTexts = document.querySelectorAll('.celebration h1, .invitation-subtitle, .anniversary h2, .anniversary p, .program h2, .photo-card figcaption, .closing p, .institution, .institution strong, .detail p, .detail strong, .schedule-row time, .schedule-row > span');

waveTexts.forEach((element) => {
  element.setAttribute('aria-label', element.textContent.replace(/\s+/g, ' ').trim());
  let position = 0;
  Array.from(element.childNodes).forEach((node) => {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((word) => {
      if (/^\s+$/.test(word)) {
        fragment.appendChild(document.createTextNode(word));
        return;
      }
      const group = document.createElement('span');
      group.className = 'wave-word';
      group.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach((character) => {
        const letter = document.createElement('span');
        letter.className = 'wave-letter';
        letter.style.setProperty('--wave-delay', `${position * -0.08}s`);
        letter.textContent = character;
        group.appendChild(letter);
        position += 1;
      });
      fragment.appendChild(group);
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
