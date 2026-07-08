// ===================== script.js =====================
// ─── ОСНОВНАЯ ДОСКА (интерактивный canvas) ───
(function() {
    const canvas = document.getElementById('vectorCanvas');
    const ctx = canvas.getContext('2d');

    const W = 1000,
        H = 900;

    let origin = { x: 280, y: 600 };
    const a = { x: 220, y: -200 };
    let b = { x: 160, y: 180 };

    let isDraggingB = false;
    let isDraggingOrigin = false;
    let dragOffset = { x: 0, y: 0 };

    document.getElementById('resetOriginBtn').addEventListener('click', function() {
        origin.x = 0;
        origin.y = 0;
        draw();
    });

    document.getElementById('centerOriginBtn').addEventListener('click', function() {
        origin.x = W / 2;
        origin.y = H / 2;
        draw();
    });

    function draw() {
        ctx.clearRect(0, 0, W, H);

        ctx.strokeStyle = 'rgba(0,0,0,0.05)';
        ctx.lineWidth = 0.5;
        for (let x = 0; x <= W; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, H);
            ctx.stroke();
        }
        for (let y = 0; y <= H; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(W, y);
            ctx.stroke();
        }

        const c = { x: a.x + b.x, y: a.y + b.y };

        const endA = { x: origin.x + a.x, y: origin.y + a.y };
        const endB = { x: origin.x + b.x, y: origin.y + b.y };
        const endC = { x: origin.x + c.x, y: origin.y + c.y };

        drawArrow(ctx, origin.x, origin.y, endA.x, endA.y, '#2c7a5e', 6, true);
        drawArrow(ctx, origin.x, origin.y, endB.x, endB.y, '#d35400', 6, true);
        drawArrow(ctx, origin.x, origin.y, endC.x, endC.y, '#2980b9', 6, true);

        drawArrow(ctx, endA.x, endA.y, endC.x, endC.y, '#d35400', 3.5, true, true);

        ctx.setLineDash([6, 8]);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = 'rgba(0,0,0,0.08)';
        ctx.beginPath();
        ctx.moveTo(endA.x, endA.y);
        ctx.lineTo(endC.x, endC.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(endB.x, endB.y);
        ctx.lineTo(endC.x, endC.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = 'bold 28px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';

        ctx.fillStyle = '#2c7a5e';
        ctx.fillText('a', (origin.x + endA.x) / 2 - 16, (origin.y + endA.y) / 2 - 16);
        ctx.fillStyle = '#d35400';
        ctx.fillText('b', (origin.x + endB.x) / 2 + 18, (origin.y + endB.y) / 2 - 14);
        ctx.fillStyle = '#2980b9';
        ctx.fillText('c = a + b', (origin.x + endC.x) / 2 + 14, (origin.y + endC.y) / 2 - 22);

        ctx.font = '20px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = 'rgba(211,84,0,0.6)';
        ctx.fillText('b (треугольник)', (endA.x + endC.x) / 2 + 16, (endA.y + endC.y) / 2 - 10);

        const dragX = endB.x;
        const dragY = endB.y;
        const grad = ctx.createRadialGradient(dragX, dragY, 2, dragX, dragY, 30);
        grad.addColorStop(0, 'rgba(211,84,0,0.4)');
        grad.addColorStop(1, 'rgba(211,84,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(dragX, dragY, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(dragX, dragY, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#d35400';
        ctx.shadowColor = 'rgba(211,84,0,0.3)';
        ctx.shadowBlur = 16;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 3;
        ctx.stroke();

        const originX = origin.x;
        const originY = origin.y;
        ctx.beginPath();
        ctx.arc(originX, originY, 18, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.08)';
        ctx.shadowBlur = 0;
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.font = '20px "Segoe UI", system-ui, sans-serif';
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`a = (${(a.x).toFixed(1)}, ${(a.y).toFixed(1)})`, 30, 16);
        ctx.fillText(`b = (${(b.x).toFixed(1)}, ${(b.y).toFixed(1)})`, 30, 44);
        ctx.fillText(`c = (${(c.x).toFixed(1)}, ${(c.y).toFixed(1)})`, 30, 72);
        ctx.fillText(`origin = (${(origin.x).toFixed(1)}, ${(origin.y).toFixed(1)})`, 30, 100);

        ctx.font = '18px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#2c7a5e';
        ctx.fillText('● a', W - 30, 16);
        ctx.fillStyle = '#d35400';
        ctx.fillText('● b', W - 30, 42);
        ctx.fillStyle = '#2980b9';
        ctx.fillText('● c', W - 30, 68);
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillText('○ origin (перетащите)', W - 30, 94);
    }

    function drawArrow(ctx, x1, y1, x2, y2, color, width, withHead = true, dashed = false) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        if (len < 1) return;

        const angle = Math.atan2(dy, dx);
        const headLen = Math.min(26, len * 0.3);
        const headAngle = 0.45;

        ctx.save();
        ctx.shadowColor = color + '30';
        ctx.shadowBlur = dashed ? 0 : 14;
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (dashed) {
            ctx.setLineDash([6, 8]);
            ctx.globalAlpha = 0.55;
        }

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        if (withHead && len > 14) {
            ctx.fillStyle = color;
            ctx.shadowBlur = dashed ? 0 : 12;
            ctx.setLineDash([]);
            ctx.globalAlpha = dashed ? 0.7 : 1;
            ctx.beginPath();
            ctx.moveTo(x2, y2);
            ctx.lineTo(
                x2 - headLen * Math.cos(angle - headAngle),
                y2 - headLen * Math.sin(angle - headAngle)
            );
            ctx.lineTo(
                x2 - headLen * Math.cos(angle + headAngle),
                y2 - headLen * Math.sin(angle + headAngle)
            );
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    }

    function hitTestB(mx, my) {
        const endB = { x: origin.x + b.x, y: origin.y + b.y };
        const dx = mx - endB.x;
        const dy = my - endB.y;
        return (dx * dx + dy * dy) < 900;
    }

    function hitTestOrigin(mx, my) {
        const dx = mx - origin.x;
        const dy = my - origin.y;
        return (dx * dx + dy * dy) < 600;
    }

    function getMousePos(e) {
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const clientX = e.clientX || (e.touches && e.touches[0].clientX);
        const clientY = e.clientY || (e.touches && e.touches[0].clientY);
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    function onPointerDown(e) {
        e.preventDefault();
        const pos = getMousePos(e);
        if (hitTestB(pos.x, pos.y)) {
            isDraggingB = true;
            const endB = { x: origin.x + b.x, y: origin.y + b.y };
            dragOffset.x = pos.x - endB.x;
            dragOffset.y = pos.y - endB.y;
            canvas.style.cursor = 'grabbing';
        } else if (hitTestOrigin(pos.x, pos.y)) {
            isDraggingOrigin = true;
            dragOffset.x = pos.x - origin.x;
            dragOffset.y = pos.y - origin.y;
            canvas.style.cursor = 'move';
        }
    }

    function onPointerMove(e) {
        e.preventDefault();
        const pos = getMousePos(e);

        if (isDraggingB) {
            let newX = pos.x - dragOffset.x;
            let newY = pos.y - dragOffset.y;
            const margin = 50;
            newX = Math.max(margin, Math.min(W - margin, newX));
            newY = Math.max(margin, Math.min(H - margin, newY));
            b.x = newX - origin.x;
            b.y = newY - origin.y;
            draw();
        } else if (isDraggingOrigin) {
            let newX = pos.x - dragOffset.x;
            let newY = pos.y - dragOffset.y;
            const margin = 60;
            newX = Math.max(margin, Math.min(W - margin, newX));
            newY = Math.max(margin, Math.min(H - margin, newY));
            origin.x = newX;
            origin.y = newY;
            draw();
        } else {
            if (hitTestB(pos.x, pos.y)) {
                canvas.style.cursor = 'grab';
            } else if (hitTestOrigin(pos.x, pos.y)) {
                canvas.style.cursor = 'move';
            } else {
                canvas.style.cursor = 'default';
            }
        }
    }

    function onPointerUp(e) {
        if (isDraggingB || isDraggingOrigin) {
            isDraggingB = false;
            isDraggingOrigin = false;
            canvas.style.cursor = 'default';
            draw();
        }
    }

    canvas.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        onPointerDown(e);
    }, { passive: false });
    window.addEventListener('touchmove', (e) => {
        e.preventDefault();
        onPointerMove(e);
    }, { passive: false });
    window.addEventListener('touchend', (e) => {
        e.preventDefault();
        onPointerUp(e);
    }, { passive: false });

    draw();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(draw, 100);
    });

})();

// ─── РИСОВАНИЕ СХЕМ ДЛЯ ЗАДАЧ (отдельные canvas) ───
(function() {
    function drawTaskCanvas(canvasId, label1, val1, label2, val2, labelRes, valRes, color1, color2, colorRes, unit) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const W = canvas.width,
            H = canvas.height;

        ctx.clearRect(0, 0, W, H);

        // Пунктирные оси
        const originX = 150;
        const originY = 165;
        ctx.strokeStyle = '#ccc';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(W - 20, originY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(originX, 25);
        ctx.stroke();
        ctx.setLineDash([]);

        const scale = 22;
        // первый вектор (вверх)
        const x1 = originX,
            y1 = originY;
        const endX1 = x1,
            endY1 = y1 - val1 * scale;
        drawArrow2(ctx, x1, y1, endX1, endY1, color1, 6);

        // второй вектор (вправо)
        const x2 = originX,
            y2 = originY;
        const endX2 = x2 + val2 * scale,
            endY2 = y2;
        drawArrow2(ctx, x2, y2, endX2, endY2, color2, 6);

        // результирующий
        const endXR = endX2,
            endYR = endY1;
        drawArrow2(ctx, x1, y1, endXR, endYR, colorRes, 6);

        // пунктирные линии параллелограмма
        ctx.strokeStyle = colorRes;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.globalAlpha = 0.4;
        ctx.beginPath();
        ctx.moveTo(endX1, endY1);
        ctx.lineTo(endXR, endYR);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(endX2, endY2);
        ctx.lineTo(endXR, endYR);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.setLineDash([]);

        // Подписи с белым фоном
        ctx.font = 'bold 17px "Segoe UI", system-ui, sans-serif';

        function fillTextWithBackground(text, x, y, color, align, baseline, padding) {
            padding = padding || 5;
            ctx.textAlign = align;
            ctx.textBaseline = baseline;
            const metrics = ctx.measureText(text);
            const w = metrics.width + padding * 2;
            const h = 28 + padding * 2;
            let rx, ry;
            if (align === 'right') rx = x - w;
            else if (align === 'center') rx = x - w / 2;
            else rx = x;
            if (baseline === 'middle') ry = y - h / 2;
            else if (baseline === 'bottom') ry = y - h;
            else ry = y;
            ctx.fillStyle = 'rgba(255,255,255,0.9)';
            ctx.shadowBlur = 0;
            ctx.fillRect(rx - 2, ry - 2, w + 4, h + 4);
            ctx.fillStyle = color;
            ctx.shadowColor = 'rgba(0,0,0,0.1)';
            ctx.shadowBlur = 2;
            ctx.fillText(text, x, y);
        }

        // Подпись для первого (вертикального) – слева
        const midX1 = x1 - 20;
        const midY1 = (y1 + endY1) / 2;
        fillTextWithBackground(label1 + ' = ' + val1 + unit, midX1, midY1, color1, 'right', 'middle');

        // Подпись для второго (горизонтального) – снизу
        const midX2 = (x2 + endX2) / 2;
        const midY2 = y2 + 26;
        fillTextWithBackground(label2 + ' = ' + val2 + unit, midX2, midY2, color2, 'center', 'top');

        // Подпись для результирующего – справа от диагонали
        const midXR = (x1 + endXR) / 2 + 44;
        const midYR = (y1 + endYR) / 2 - 28;
        const resVal = Math.sqrt(val1 * val1 + val2 * val2);
        fillTextWithBackground(labelRes + ' ≈ ' + resVal.toFixed(2) + unit, midXR, midYR, colorRes, 'left', 'bottom');
    }

    function drawArrow2(ctx, x1, y1, x2, y2, color, width) {
        const dx = x2 - x1,
            dy = y2 - y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        if (len < 1) return;
        const angle = Math.atan2(dy, dx);
        const headLen = Math.min(20, len * 0.3);
        const headAngle = 0.45;

        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(
            x2 - headLen * Math.cos(angle - headAngle),
            y2 - headLen * Math.sin(angle - headAngle)
        );
        ctx.lineTo(
            x2 - headLen * Math.cos(angle + headAngle),
            y2 - headLen * Math.sin(angle + headAngle)
        );
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    // Задача 1
    drawTaskCanvas('task1Canvas', 'v_л', 5, 'v_т', 3, 'v_рез', 0, '#2c7a5e', '#d35400', '#2980b9', ' м/с');

    // Задача 2
    drawTaskCanvas('task2Canvas', 'F_1', 6, 'F_2', 8, '|F|', 0, '#2c7a5e', '#d35400', '#2980b9', ' Н');

})();