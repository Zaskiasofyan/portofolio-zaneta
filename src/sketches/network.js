(function () {
  const container = document.getElementById('network-container');
  if (!container || typeof p5 === 'undefined') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clusterLabels = ['People', 'Learning', 'Technology'];
  const clusterColors = [[34, 211, 238], [139, 92, 246], [34, 211, 238]];

  const sketch = (p) => {
    let nodes = [];
    let visible = true;

    p.setup = () => {
      const canvas = p.createCanvas(container.clientWidth, container.clientHeight);
      canvas.parent(container);
      p.pixelDensity(window.matchMedia('(max-width: 767px)').matches ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      createNodes();
      p.noiseSeed(42);
      if (reducedMotion) p.noLoop();
    };

    function clusterCenter(cluster) {
      return {
        x: p.width * [0.17, 0.5, 0.83][cluster],
        y: p.height * 0.72
      };
    }

    function createNodes() {
      const mobile = p.width < 768;
      const perCluster = mobile ? 10 : (reducedMotion ? 14 : 24);
      nodes = [];

      clusterLabels.forEach((label, cluster) => {
        const center = clusterCenter(cluster);
        for (let i = 0; i < perCluster; i++) {
          nodes.push({
            cluster,
            x: center.x + p.random(-p.width * 0.045, p.width * 0.045),
            y: center.y + p.random(-34, 34),
            vx: p.random(-0.12, 0.12),
            vy: p.random(-0.12, 0.12),
            r: p.random(1.3, 2.2)
          });
        }
      });
    }

    p.draw = () => {
      if (!visible) return;
      p.clear();

      nodes.forEach((node, index) => {
        const center = clusterCenter(node.cluster);
        const color = clusterColors[node.cluster];

        if (!reducedMotion) {
          node.vx += (center.x - node.x) * 0.00045;
          node.vy += (center.y - node.y) * 0.00045;
          node.vx += (p.noise(index * 0.2, p.frameCount * 0.004) - 0.5) * 0.018;
          node.vy += (p.noise(index * 0.2 + 50, p.frameCount * 0.004) - 0.5) * 0.018;

          if (p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height) {
            const dx = p.mouseX - node.x;
            const dy = p.mouseY - node.y;
            const distance = p.sqrt(dx * dx + dy * dy);
            if (distance < 220) {
              const force = (1 - distance / 220) * 0.0012;
              node.vx += dx * force;
              node.vy += dy * force;
            }
          }

          node.vx = p.constrain(node.vx, -0.35, 0.35);
          node.vy = p.constrain(node.vy, -0.35, 0.35);
          node.x += node.vx;
          node.y += node.vy;
        }

        p.noStroke();
        p.fill(color[0], color[1], color[2], 125);
        p.circle(node.x, node.y, node.r * 2);

        for (let nextIndex = index + 1; nextIndex < nodes.length; nextIndex++) {
          const next = nodes[nextIndex];
          if (node.cluster !== next.cluster) continue;
          const distance = p.dist(node.x, node.y, next.x, next.y);
          const maxDistance = p.width < 768 ? 78 : 118;
          if (distance < maxDistance) {
            p.stroke(139, 92, 246, p.map(distance, 0, maxDistance, 42, 4));
            p.strokeWeight(0.65);
            p.line(node.x, node.y, next.x, next.y);
          }
        }
      });

      p.textAlign(p.CENTER, p.CENTER);
      p.textSize(p.width < 768 ? 10 : 12);
      p.noStroke();
      clusterLabels.forEach((label, cluster) => {
        const center = clusterCenter(cluster);
        const color = clusterColors[cluster];
        p.fill(color[0], color[1], color[2], 115);
        p.text(label, center.x, p.height * 0.88);
      });
    };

    p.windowResized = () => {
      p.resizeCanvas(container.clientWidth, container.clientHeight);
      createNodes();
      if (reducedMotion) p.redraw();
    };

    p.setVisible = (value) => {
      visible = value;
      if (reducedMotion && visible) p.redraw();
    };
  };

  const instance = new p5(sketch);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      instance.setVisible(entries[0].isIntersecting);
    }, { threshold: 0.05 });
    observer.observe(container);
  }
})();
