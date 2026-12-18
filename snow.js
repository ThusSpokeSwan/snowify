(() => {
    const canvas =document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100vw';
    canvas.style.height = '100vh';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '2147483647';

    document.body.appendChild(canvas);

    function resize(){
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    ctx.beginPath();
    ctx.arc(200, 200, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'red';
    ctx.fill();


})();