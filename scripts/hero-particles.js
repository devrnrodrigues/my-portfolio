(function initHeroParticles() {
  const canvas = document.getElementById('canvas');
  const toggleEffect = document.getElementById('toggleEffect');
  const switchContainer = document.getElementById('switchContainer');
  const placeholder = document.getElementById('titlePlaceholder');
  if (!canvas || !toggleEffect || !switchContainer || !placeholder) return;

  const ctx = canvas.getContext('2d');
  let isEffectActive = true;
  let width;
  let height;
  let dpr;
  let particles = [];
  let textCenterX;
  let textCenterY;
  let textWidth;
  let textHeight;
  let isAnimating = false;

  let mouseX = -9999;
  let mouseY = -9999;
  let prevMouseX = -9999;
  let prevMouseY = -9999;
  let mouseVX = 0;
  let mouseVY = 0;
  let isHovered = false;

  toggleEffect.addEventListener('change', (e) => {
    isEffectActive = e.target.checked;
    if (!isEffectActive) {
      isHovered = false;
      mouseX = -9999;
      mouseY = -9999;
    }
  });

  function createTextParticles() {
    if (width < 768) return [];

    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCanvas.width = width;
    tempCanvas.height = height;

    const fontSize = Math.max(32, Math.min(width * 0.065, 72));
    const lineHeight = fontSize * 1.2;

    tempCtx.fillStyle = '#000';
    tempCtx.font = `800 ${fontSize}px "Poppins", sans-serif`;
    tempCtx.textAlign = 'left';
    tempCtx.textBaseline = 'top';

    const line1 = 'Desenvolvedor Backend';
    const line2 = 'Java.';

    const placeholderRect = placeholder.getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();
    const startX = placeholderRect.left - canvasRect.left;
    const startY = placeholderRect.top - canvasRect.top;
    const line1Y = startY;
    const line2Y = startY + lineHeight;

    tempCtx.fillText(line1, startX, line1Y);
    tempCtx.fillText(line2, startX, line2Y);

    const line1Width = tempCtx.measureText(line1).width;
    const line2Width = tempCtx.measureText(line2).width;
    const switchGap = 16;

    switchContainer.style.left = `${startX + line2Width + switchGap}px`;
    switchContainer.style.top = `${line2Y + (fontSize * 0.5)}px`;

    textWidth = Math.max(line1Width, line2Width) + 40;
    textHeight = lineHeight * 2 + 20;
    textCenterX = startX + textWidth / 2 - 20;
    textCenterY = startY + lineHeight;

    const data = tempCtx.getImageData(0, 0, width, height).data;
    const coordinates = [];
    const step = width < 600 ? 5 : 4;

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const index = (y * width + x) * 4;
        if (data[index + 3] > 128) {
          coordinates.push({ x: x + step / 2, y: y + step / 2 });
        }
      }
    }

    return coordinates.map((coord) => ({
      x: coord.x,
      y: coord.y,
      originX: coord.x,
      originY: coord.y,
      size: step * 1.25,
      color: Math.random() > 0.15 ? '#000' : '#444',
      state: 'idle',
      progress: 0,
      edgeX: 0,
      edgeY: 0
    }));
  }

  function initCanvas() {
    dpr = window.devicePixelRatio || 1;
    const heroEl = document.querySelector('.hero');
    width = window.innerWidth;
    height = heroEl ? heroEl.offsetHeight : window.innerHeight;

    if (width < 768) {
      canvas.width = 0;
      canvas.height = 0;
      particles = [];
      return;
    }

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = createTextParticles();
  }

  canvas.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768 || !isEffectActive) return;
    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    if (prevMouseX !== -9999) {
      mouseVX = currentX - prevMouseX;
      mouseVY = currentY - prevMouseY;
    }

    prevMouseX = mouseX = currentX;
    prevMouseY = mouseY = currentY;

    isHovered =
      mouseX >= textCenterX - textWidth / 2 &&
      mouseX <= textCenterX + textWidth / 2 &&
      mouseY >= textCenterY - textHeight / 2 &&
      mouseY <= textCenterY + textHeight / 2;
  });

  canvas.addEventListener('touchmove', (e) => {
    if (window.innerWidth < 768 || !isEffectActive) return;
    if (e.touches.length > 0) {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.touches[0].clientX - rect.left;
      mouseY = e.touches[0].clientY - rect.top;
      isHovered = true;
    }
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    isHovered = false;
    mouseX = -9999;
    mouseY = -9999;
  });

  canvas.addEventListener('mouseleave', () => {
    isHovered = false;
    mouseX = -9999;
    mouseY = -9999;
    prevMouseX = -9999;
    prevMouseY = -9999;
    mouseVX = 0;
    mouseVY = 0;
  });

  function animate() {
    if (window.innerWidth < 768) {
      ctx.clearRect(0, 0, width, height);
      requestAnimationFrame(animate);
      return;
    }

    ctx.clearRect(0, 0, width, height);
    mouseVX *= 0.8;
    mouseVY *= 0.8;

    particles.forEach((p) => {
      if (p.state === 'idle') {
        let targetX = p.originX;
        let targetY = p.originY;

        if (isEffectActive && isHovered) {
          const origDx = p.originX - mouseX;
          const origDy = p.originY - mouseY;
          const origDist = Math.sqrt(origDx * origDx + origDy * origDy);
          const radius = Math.min(width, height) * 0.02;

          if (origDist < radius && origDist > 0) {
            p.state = 'to_edge';
            p.progress = 0;
            const angle = Math.atan2(origDy, origDx);
            const edgeDist = Math.hypot(width, height) * 0.9;
            p.edgeX = Math.max(20, Math.min(width - 20, mouseX + Math.cos(angle) * edgeDist));
            p.edgeY = Math.max(20, Math.min(height - 20, mouseY + Math.sin(angle) * edgeDist));
          }
        } else if (isEffectActive) {
          const mdx = p.originX - mouseX;
          const mdy = p.originY - mouseY;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mdist < 35 && mdist > 0) {
            const pushAngle = Math.atan2(mdy, mdx);
            const repelForce = (35 - mdist) * 0.8;
            targetX = p.originX + Math.cos(pushAngle) * repelForce;
            targetY = p.originY + Math.sin(pushAngle) * repelForce;
          }
        }

        const returnDx = targetX - p.x;
        const returnDy = targetY - p.y;
        const distToTarget = Math.sqrt(returnDx * returnDx + returnDy * returnDy);

        if (distToTarget > 0.1) {
          const speed = 2.4;
          p.x += (returnDx / distToTarget) * Math.min(speed, distToTarget);
          p.y += (returnDy / distToTarget) * Math.min(speed, distToTarget);
        }
      } else if (p.state === 'to_edge') {
        p.progress += 0.006;
        if (p.progress >= 1) {
          p.progress = 1;
          p.state = 'to_origin';
        }
        p.x = p.originX + (p.edgeX - p.originX) * p.progress;
        p.y = p.originY + (p.edgeY - p.originY) * p.progress;
      } else if (p.state === 'to_origin') {
        p.progress -= 0.008;
        if (p.progress <= 0) {
          p.progress = 0;
          p.state = 'idle';
        }
        p.x = p.originX + (p.edgeX - p.originX) * p.progress;
        p.y = p.originY + (p.edgeY - p.originY) * p.progress;
      }

      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    requestAnimationFrame(animate);
  }

  document.fonts.ready.then(() => {
    initCanvas();
    if (!isAnimating) {
      isAnimating = true;
      requestAnimationFrame(animate);
    }
  });

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initCanvas();
    }, 150);
  });
})();
