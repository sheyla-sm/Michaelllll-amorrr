// © Zero - Código libre no comercial

// ===============================
// Cargar el SVG del árbol
// ===============================
fetch('Img/treelove.svg')
  .then(res => res.text())
  .then(svgText => {
    const container = document.getElementById('tree-container');
    container.innerHTML = svgText;
    const svg = container.querySelector('svg');
    if (!svg) return;

    const allPaths = Array.from(svg.querySelectorAll('path'));

    allPaths.forEach(path => {
      path.style.stroke = '#222';
      path.style.strokeWidth = '2.5';
      path.style.fillOpacity = '0';
      const length = path.getTotalLength();
      path.style.strokeDasharray = length;
      path.style.strokeDashoffset = length;
      path.style.transition = 'none';
    });

    setTimeout(() => {
      allPaths.forEach((path, i) => {
        path.style.transition =
          `stroke-dashoffset 1.2s cubic-bezier(.77,0,.18,1) ${i * 0.08}s,
           fill-opacity 0.5s ${0.9 + i * 0.08}s`;
        path.style.strokeDashoffset = 0;

        setTimeout(() => {
          path.style.fillOpacity = '1';
          path.style.stroke = '';
          path.style.strokeWidth = '';
        }, 1200 + i * 80);
      });

      const totalDuration = 1200 + (allPaths.length - 1) * 80 + 500;
      setTimeout(() => {
        svg.classList.add('move-and-scale');
        setTimeout(() => {
          showDedicationText();
          startFloatingObjects();
          showCountdown();
          playBackgroundMusic();
        }, 1200);
      }, totalDuration);
    }, 50);

    const heartPaths = allPaths.filter(el => {
      const style = el.getAttribute('style') || '';
      return style.includes('#FC6F58') || style.includes('#C1321F');
    });

    heartPaths.forEach(path => path.classList.add('animated-heart'));
  });

// ===============================
// Texto con efecto typing (MENSAJE 1)
// ===============================
function showDedicationText() {
  const text = `Para el amor de mi vida:

Desde el primer momento supe que algo en ti era diferente. 
No fue solo tu sonrisa o tu forma de hablar, fue la manera en 
la que sin darte cuenta empezaste a ser parte de mi mundo.
Gracias por llegar a mi vida y cambiarla, por acompañarme incluso 
cuando no sé cómo explicar lo que siento, por quedarte en los días 
buenos y también en los difíciles.
Contigo aprendí que el amor no es perfecto, pero sí real. 
Que amar es elegirnos todos los días, te amo por lo que eres,
por lo que fuimos y por todo lo que aún nos falta vivir juntos.`;

  const container = document.getElementById('dedication-text');
  container.classList.add('typing');

  let i = 0;
  function type() {
    if (i <= text.length) {
      container.textContent = text.slice(0, i);
      i++;
      setTimeout(type, text[i - 2] === '\n' ? 350 : 45);
    } else {
      setTimeout(showSignature, 600);
    }
  }
  type();
}

// ===============================
// Firma
// ===============================
function showSignature() {
  const dedication = document.getElementById('dedication-text');
  let signature = dedication.querySelector('#signature');

  if (!signature) {
    signature = document.createElement('div');
    signature.id = 'signature';
    signature.className = 'signature';
    dedication.appendChild(signature);
  }

  signature.textContent = "Con amor, Shey";
  signature.classList.add('visible');
}

// ===============================
// Pétalos flotantes
// ===============================
function startFloatingObjects() {
  const container = document.getElementById('floating-objects');
  let count = 0;

  function spawn() {
    let el = document.createElement('div');
    el.className = 'floating-petal';
    el.style.left = `${Math.random() * 90 + 2}%`;
    el.style.top = `${100 + Math.random() * 10}%`;
    container.appendChild(el);

    const duration = 6000 + Math.random() * 4000;
    const drift = (Math.random() - 0.5) * 60;

    setTimeout(() => {
      el.style.transition = `transform ${duration}ms linear, opacity 1.2s`;
      el.style.transform =
        `translate(${drift}px, -110vh) rotate(${Math.random() * 360}deg)`;
      el.style.opacity = 0;
    }, 30);

    setTimeout(() => el.remove(), duration + 2000);

    if (count++ < 32) {
      setTimeout(spawn, 350 + Math.random() * 500);
    } else {
      setTimeout(spawn, 1200 + Math.random() * 1200);
    }
  }
  spawn();
}

// ===============================
// CONTADOR DE DÍAS Y ANIVERSARIO
// ===============================
function showCountdown() {
  const container = document.getElementById('countdown');

  // Fecha de inicio: 26 de abril de 2025
  const startDate = new Date(2025, 3, 26);

  function getNextAnniversary() {
    const now = new Date();
    let year = now.getFullYear();
    let anniversary = new Date(year, 3, 26);
    if (anniversary < now) anniversary = new Date(year + 1, 3, 26);
    return anniversary;
  }

  function update() {
    const now = new Date();
    const daysTogether = Math.floor(
      (now - startDate) / (1000 * 60 * 60 * 24)
    );

    const diff = getNextAnniversary() - now;

    const d = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
    const h = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
    const m = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));
    const s = Math.max(0, Math.floor((diff / 1000) % 60));

    container.innerHTML = `
      Llevamos juntos: <b>${daysTogether}</b> días<br>
      Nuestro aniversario: <b>${d}d ${h}h ${m}m ${s}s</b>
    `;

    container.classList.add('visible');
  }

  update();
  setInterval(update, 1000);
}

// ===============================
// Música de fondo
// ===============================
function playBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  audio.src = 'Music/music1.mp3';
  audio.volume = 0.7;
  audio.loop = true;

  audio.play().catch(() => {
    document.body.addEventListener(
      'click',
      () => audio.play(),
      { once: true }
    );
  });
}
