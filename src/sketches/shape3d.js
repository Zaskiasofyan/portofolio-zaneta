(function () {
  const container = document.getElementById('shape-container');
  if (!container || typeof p5 === 'undefined') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sketch = (p) => {
    let visible = true;
    let targetRotationX = 0;
    let targetRotationY = 0;

    p.setup = () => {
      const canvas = p.createCanvas(container.clientWidth, container.clientHeight, p.WEBGL);
      canvas.parent(container);
      p.pixelDensity(window.matchMedia('(max-width: 767px)').matches ? 1 : Math.min(window.devicePixelRatio || 1, 1.25));
    };

    p.mouseMoved = () => {
      if (reducedMotion) return;
      targetRotationX = p.map(p.constrain(p.mouseY, 0, p.height), 0, p.height, -0.45, 0.45);
      targetRotationY = p.map(p.constrain(p.mouseX, 0, p.width), 0, p.width, -0.55, 0.55);
    };

    p.draw = () => {
      if (!visible) return;
      p.clear();
      p.rotateX(targetRotationX);
      p.rotateY(targetRotationY);
      if (!reducedMotion) p.rotateZ(p.frameCount * 0.003);

      p.stroke(139, 92, 246);
      p.strokeWeight(1);
      p.noFill();
      p.sphere(p.min(p.width, p.height) * 0.16, 12, 8);

      p.push();
      p.rotateX(p.PI / 2);
      p.stroke(34, 211, 238, 210);
      p.torus(p.min(p.width, p.height) * 0.105, p.min(p.width, p.height) * 0.018, 28, 12);
      p.pop();
    };

    p.windowResized = () => {
      p.resizeCanvas(container.clientWidth, container.clientHeight);
    };

    p.setVisible = (value) => { visible = value; };
  };

  const instance = new p5(sketch);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      instance.setVisible(entries[0].isIntersecting);
    }, { threshold: 0.05 });
    observer.observe(container);
  }
})();
