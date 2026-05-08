document.addEventListener("DOMContentLoaded", function () {

    const oval = document.getElementById("Oval");
    const siriWave = document.getElementById("SiriWave");

    const micBtn = document.getElementById("MicBtn");
    const backBtn = document.getElementById("BackBtn");
    const sendBtn = document.getElementById("SendBtn");
    const chatBtn = document.getElementById("ChatBtn");
    const settingsBtn = document.getElementById("SettingsBtn");

    const chatbox = document.getElementById("chatbox");
    const miniStatus = document.getElementById("miniStatus");

    let isListening = false;

    createBackgroundParticles();
    createCircularWaveAnimation();

    micBtn.addEventListener("click", function () {
        openVoiceMode();
    });

    backBtn.addEventListener("click", function () {
        closeVoiceMode();
    });

    sendBtn.addEventListener("click", function () {
        sendMessage();
    });

    chatbox.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

    chatBtn.addEventListener("click", function () {
        showStatus("Chat bientôt disponible");
    });

    settingsBtn.addEventListener("click", function () {
        showStatus("Paramètres bientôt disponibles");
    });

    function openVoiceMode() {
        oval.classList.add("fade-out");

        setTimeout(function () {
            oval.hidden = true;
            oval.classList.remove("fade-out");

            siriWave.hidden = false;
            siriWave.classList.add("fade-in");

            isListening = true;

            setTimeout(function () {
                siriWave.classList.remove("fade-in");
            }, 450);

            if (window.eel) {
                try {
                    if (typeof eel.playClickSound === "function") {
                        eel.playClickSound();
                    }

                    if (typeof eel.allCommands === "function") {
                        eel.allCommands()();
                    }
                } catch (error) {
                    console.log("Eel n'est pas encore connecté.");
                }
            }

        }, 280);
    }

    function closeVoiceMode() {
        siriWave.classList.add("fade-out");

        setTimeout(function () {
            siriWave.hidden = true;
            siriWave.classList.remove("fade-out");

            oval.hidden = false;
            oval.classList.add("fade-in");

            isListening = false;

            setTimeout(function () {
                oval.classList.remove("fade-in");
            }, 450);

        }, 280);
    }

    function sendMessage() {
        const message = chatbox.value.trim();

        if (message === "") {
            showStatus("Écris un message d'abord");
            return;
        }

        showStatus("Message envoyé : " + message);
        chatbox.value = "";

        if (window.eel) {
            try {
                if (typeof eel.playClickSound === "function") {
                    eel.playClickSound();
                }
            } catch (error) {
                console.log("Eel n'est pas encore connecté.");
            }
        }
    }

    function showStatus(text) {
        miniStatus.textContent = text;

        setTimeout(function () {
            miniStatus.textContent = "Assistant prêt";
        }, 1800);
    }

    function createCircularWaveAnimation() {
        const svg = document.getElementById("waveSvg");

        if (!svg) {
            return;
        }

        const NS = "http://www.w3.org/2000/svg";
        const centerX = 250;
        const centerY = 250;

            const rings = [
        {
            radius: 178,
            amplitude: 13,
            frequency: 17,
            speed: 1.15,
            color: "#F4F4F4",
            width: 2.1,
            opacity: 0.88,
            dash: "3 5",
            points: 290
        },
        {
            radius: 164,
            amplitude: 11,
            frequency: 19,
            speed: -0.95,
            color: "#F15A0C",
            width: 1.8,
            opacity: 0.82,
            dash: "",
            points: 290
        },
        {
            radius: 153,
            amplitude: 9,
            frequency: 15,
            speed: 0.85,
            color: "#FFD2B5",
            width: 1.5,
            opacity: 0.72,
            dash: "2 4",
            points: 290
        },
        {
            radius: 143,
            amplitude: 8,
            frequency: 21,
            speed: -0.78,
            color: "#FFFFFF",
            width: 1.15,
            opacity: 0.42,
            dash: "",
            points: 290
        },
        {
            radius: 132,
            amplitude: 6,
            frequency: 23,
            speed: 0.72,
            color: "#FF8A4C",
            width: 1,
            opacity: 0.32,
            dash: "1 5",
            points: 290
        },
        {
            radius: 122,
            amplitude: 5,
            frequency: 25,
            speed: -0.65,
            color: "#F4F4F4",
            width: 0.9,
            opacity: 0.18,
            dash: "2 6",
            points: 290
        },
        {
            radius: 188,
            amplitude: 8,
            frequency: 13,
            speed: -0.55,
            color: "#F15A0C",
            width: 1.1,
            opacity: 0.22,
            dash: "2 7",
            points: 290
        }
    ];

        const paths = [];

        svg.innerHTML = "";

        rings.forEach(function (ring) {
            const path = document.createElementNS(NS, "path");

            path.setAttribute("fill", "none");
            path.setAttribute("stroke", ring.color);
            path.setAttribute("stroke-width", ring.width);
            path.setAttribute("stroke-opacity", ring.opacity);
            path.setAttribute("stroke-linecap", "round");
            path.setAttribute("stroke-linejoin", "round");

            if (ring.dash !== "") {
                path.setAttribute("stroke-dasharray", ring.dash);
            }

            svg.appendChild(path);

            paths.push({
                element: path,
                config: ring
            });
        });

        function buildWavePath(ring, phase, time, index) {
            let pathData = "";

            const listeningBoost = isListening ? 1.75 : 1;
            const breathing = 1 + Math.sin(time * 1.4 + index) * 0.08;

            for (let i = 0; i <= ring.points; i++) {
                const angle = (i / ring.points) * Math.PI * 2;

                const wave1 =
                    Math.sin(angle * ring.frequency + phase) *
                    ring.amplitude *
                    listeningBoost;

                const wave2 =
                    Math.sin(angle * (ring.frequency * 0.48) - phase * 1.25) *
                    ring.amplitude *
                    0.42;

                const wave3 =
                    Math.cos(angle * (ring.frequency * 0.27) + phase * 0.8) *
                    ring.amplitude *
                    0.25;

                const randomLikeMotion =
                    Math.sin(angle * 7 + time * 0.8 + index * 2.4) *
                    1.8;

                const radius =
                    ring.radius * breathing +
                    wave1 +
                    wave2 +
                    wave3 +
                    randomLikeMotion;

                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;

                if (i === 0) {
                    pathData += `M ${x.toFixed(2)} ${y.toFixed(2)}`;
                } else {
                    pathData += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
                }
            }

            pathData += " Z";

            return pathData;
        }

        function animateWaves(timeStamp) {
            const time = timeStamp * 0.001;

            paths.forEach(function (pathObject, index) {
                const ring = pathObject.config;
                const phase = time * ring.speed + index * 0.75;

                const pathData = buildWavePath(ring, phase, time, index);

                pathObject.element.setAttribute("d", pathData);
            });

            requestAnimationFrame(animateWaves);
        }

        requestAnimationFrame(animateWaves);
    }

    function createBackgroundParticles() {
        const canvas = document.getElementById("bgParticles");
        const ctx = canvas.getContext("2d");

        let particles = [];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            createParticles();
        }

        function createParticles() {
            particles = [];

            const numberOfParticles = Math.floor(window.innerWidth / 18);

            for (let i = 0; i < numberOfParticles; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 1.9 + 0.4,
                    speedX: (Math.random() - 0.5) * 0.35,
                    speedY: (Math.random() - 0.5) * 0.35,
                    opacity: Math.random() * 0.45 + 0.15
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(function (particle) {
                ctx.beginPath();
                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle = `rgba(244, 244, 244, ${particle.opacity})`;
                ctx.fill();

                particle.x += particle.speedX;
                particle.y += particle.speedY;

                if (particle.x < 0 || particle.x > canvas.width) {
                    particle.speedX *= -1;
                }

                if (particle.y < 0 || particle.y > canvas.height) {
                    particle.speedY *= -1;
                }
            });

            connectParticles();
            requestAnimationFrame(drawParticles);
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 115) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(241, 90, 12, ${0.08 - distance / 1500})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        window.addEventListener("resize", resizeCanvas);

        resizeCanvas();
        drawParticles();
    }

});