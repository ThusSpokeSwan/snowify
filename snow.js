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


    function createFlake(randomY = true){
        return {
            x: Math.random() * canvas.width,
            y: randomY ? Math.random() * canvas.height : -10,
            radius: Math.random() * 2.5 + 1.2,
            speedY: Math.random() * 1.2 + 0.5,
            speedX: Math.random() * 0.6 - 0.3,
            angle: Math.random() * Math.PI * 2,
            swingSpeed: Math.random() * 0.02 + 0.005,
            opacity: Math.random() * 0.55 + 0.35
        };
    }

    let flakes = [];

    for(let i = 0; i < 100; i++){
        flakes.push(createFlake(true));
    }

    let animationId = null;

    function render(){

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for(let i = 0; i < flakes.length; i++){

            let f = flakes[i];

            f.angle += f.swingSpeed;
            f.y += f.speedY;
            f.x += f.speedX + Math.sin(f.angle) * 0.4;

            if(f.y > canvas.height + 5){
                flakes[i] = createFlake(false);
                continue;
            }

            if(f.x < -5){
                f.x = canvas.width + 5;
            }

            if(f.x > canvas.width + 5){
                f.x = -5;
            }

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(215, 230, 248, ${f.opacity})`;
            ctx.fill();
        }

        animationId = requestAnimationFrame(render);
    }

    render();

    document.addEventListener('visibilitychange', () => {
        if(document.hidden && animationId !== null){
            cancelAnimationFrame(animationId);
            animationId = null;
        } else if(!document.hidden && animationId === null){
            render();
        }
    });

})();