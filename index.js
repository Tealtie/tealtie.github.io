const gradient = document.querySelector(".scroll-gradient");
        const hero = document.querySelector("#hero");

        window.addEventListener("scroll", () => {
            const scrollY = window.scrollY;
            const maxScroll = window.innerHeight * 1.2;

            let progress = scrollY / maxScroll;
            progress = Math.min(Math.max(progress, 0), 1);

            gradient.style.opacity = progress;

            const heroBgOpacity = 1 - progress * 2;
            hero.style.backgroundColor = `rgba(0, 0, 0, ${heroBgOpacity})`;
        });

        const nav = document.querySelector("nav");
        const liquidGlassFilter = document.querySelector("#liquid-glass");
        const navGlassMap = document.querySelector("#nav-glass-map");

        function makeNavGlassMap(width, height) {
            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;

            const context = canvas.getContext("2d");
            const image = context.createImageData(width, height);
            const radius = Math.min(34, height / 2);
            const bezel = 28;

            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    let shiftX = 0;
                    let shiftY = 0;
                    const px = x + 0.5 - width / 2;
                    const py = y + 0.5 - height / 2;
                    const qx = Math.abs(px) - (width / 2 - radius);
                    const qy = Math.abs(py) - (height / 2 - radius);
                    const ox = Math.max(qx, 0);
                    const oy = Math.max(qy, 0);
                    const outsideLength = Math.hypot(ox, oy);
                    const edgeDepth = radius - outsideLength - Math.min(Math.max(qx, qy), 0);

                    if (outsideLength > 0) {
                        shiftX = (ox / outsideLength) * Math.sign(px);
                        shiftY = (oy / outsideLength) * Math.sign(py);
                    } else if (qx > qy) {
                        shiftX = Math.sign(px);
                    } else {
                        shiftY = Math.sign(py);
                    }

                    const strength = Math.max(0, 1 - Math.max(edgeDepth, 0) / bezel);
                    const curvedStrength = strength * strength * (3 - 2 * strength);

                    const index = (y * width + x) * 4;
                    image.data[index] = 128 - shiftX * curvedStrength * 127;
                    image.data[index + 1] = 128 - shiftY * curvedStrength * 127;
                    image.data[index + 2] = 128;
                    image.data[index + 3] = 255;
                }
            }

            context.putImageData(image, 0, 0);
            return canvas.toDataURL();
        }

        function updateNavGlassMap() {
            const width = Math.max(1, Math.round(nav.offsetWidth));
            const height = Math.max(1, Math.round(nav.offsetHeight));

            liquidGlassFilter.setAttribute("width", width);
            liquidGlassFilter.setAttribute("height", height);
            navGlassMap.setAttribute("width", width);
            navGlassMap.setAttribute("height", height);
            navGlassMap.setAttribute("href", makeNavGlassMap(width, height));
        }

        updateNavGlassMap();
        window.addEventListener("resize", updateNavGlassMap);