import { useRef, useEffect } from "react";

function Particles(){

    const canvasRef = useRef(null);

    useEffect(()=>{

        console.log("Particles montado");

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        const particles = [];

        const particleCount = 80;
        
        function resizeCanvas() {

            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;

        }

        for (let i = 0; i < particleCount; i++) {
            console.log(particles);
            particles.push(createParticle());
        }

        function createParticle() {
            return {
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.15,
                speedY: (Math.random() - 0.5) * 0.15,
            };
        }

        function drawParticles() {

            particles.forEach((particle) => {

                ctx.beginPath();

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = "#D9B382";
                ctx.fill();

            });

        }

        function updateParticles() {

            particles.forEach((particle) => {

                particle.x += particle.speedX;
                particle.y += particle.speedY;

                if (particle.x < 0) particle.x = canvas.width;

                if (particle.x > canvas.width) particle.x = 0;

                if (particle.y < 0) particle.y = canvas.height;

                if (particle.y > canvas.height) particle.y = 0;
            });

        }

        function animate() {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            updateParticles();

            drawParticles();

            requestAnimationFrame(animate);

        }

        animate();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
        };

    },[]);

    return <canvas ref={canvasRef} id="particles"></canvas>;

}

export default Particles;