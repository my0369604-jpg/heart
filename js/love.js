const blk_pitn = {
    block1: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block2: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block3: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
    block4: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block5: [[-1, 1], [0, 0], [-1, 0], [0, -1]],
    block6: [[0, -1], [0, 0], [-1, 0], [1, -1]],
    block7: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
    block8: [[-1, 1], [0, 0], [-1, 0], [-1, -1]],
    block9: [[0, -1], [0, 0], [-1, 0], [1, 0]],
    block10: [[-1, 1], [0, 0], [-1, 0], [1, 0]],
    block11: [[2, 0], [0, 0], [-1, 0], [1, 0]],
    block12: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block13: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block14: [[1, 1], [0, 0], [-1, 0], [1, 0]],
    block15: [[1, -1], [0, 0], [-1, 0], [1, 0]],
    block16: [[-1, -1], [0, 0], [-1, 0], [1, 0]],
    block17: [[0, 1], [0, 0], [-1, 0], [0, -1]],
    block18: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block19: [[0, -1], [0, 0], [-1, 0], [1, 0]],
    block20: [[1, -1], [0, 0], [-1, 0], [1, 0]],
    block21: [[0, 1], [0, 0], [-1, 0], [-1, -1]],
    block22: [[1, 1], [0, 0], [-1, 0], [1, 0]],
    block23: [[0, 2], [0, 0], [0, -1], [0, 1]]
};

const offset_pitn = {
    block1: [5, 3],
    block2: [5, 1],
    block3: [3, 4],
    block4: [3, 2],
    block5: [3, -1],
    block6: [2, 5],
    block7: [2, 1],
    block8: [1, -1],
    block9: [1, -3],
    block10: [1, 2],
    block11: [0, 3],
    block12: [0, 0],
    block13: [-1, -4],
    block14: [0, -2],
    block15: [-2, 4],
    block16: [-2, 2],
    block17: [-2, 0],
    block18: [-3, -2],
    block19: [-4, 0],
    block20: [-3, 5],
    block21: [-5, 3],
    block22: [-4, 1],
    block23: [-6, 1]
};

let blocks = document.getElementsByClassName("block"),
    block = blocks[0],
    love = document.getElementsByClassName("love")[0],
    timer = null,
    index = 0,
    clone_block;

// Particle System
const canvas = document.getElementById('heart-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 15 + 5;
        this.speed = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.angle = Math.random() * Math.PI * 2;
        this.spin = Math.random() * 0.02 - 0.01;
    }

    update() {
        this.y -= this.speed;
        this.x += Math.sin(this.angle) * 0.5;
        this.angle += this.spin;
        if (this.y < -20) this.reset();
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = `rgba(255, 77, 109, ${this.opacity})`;
        
        // Draw Heart Shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, this.size/4, 0, this.size);
        ctx.bezierCurveTo(this.size, this.size/4, this.size/2, -this.size/2, 0, 0);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateParticles);
}

// Experience Flow
const startBtn = document.getElementById('start-btn');
const overlay = document.getElementById('welcome-overlay');
const audio = document.getElementById('audios');
const progressBar = document.getElementById('progress-bar');
const messageContainer = document.getElementById('message-container');

startBtn.addEventListener('click', () => {
    overlay.classList.add('hidden');
    audio.play();
    initAnimation();
    animateParticles();
});

function initAnimation() {
    block.style.top = "50%";
    block.style.left = "50%";
    block.style.margin = "-20px 0 0 -20px";

    const block_left = 260; // Center of 520
    const block_top = 220;  // Center of 440

    timer = setInterval(() => {
        if (++index >= 24) {
            clearInterval(timer);
            Rise();
            return;
        }

        block.style.visibility = "visible";
        block.style.left = block_left + 40 * offset_pitn["block" + index][0] + "px";
        block.style.top = block_top - 40 * offset_pitn["block" + index][1] + "px";

        for (let i = 0; i < block.children.length; i++) {
            block.children[i].style.left = blk_pitn["block" + index][i][0] * -40 + "px";
            block.children[i].style.top = blk_pitn["block" + index][i][1] * -40 + "px";
        }

        clone_block = block.cloneNode(true);
        love.appendChild(clone_block);

        // Update Progress Bar
        progressBar.style.width = (index / 23) * 100 + "%";

        if (index >= 23) {
            block.style.display = "none";
        }
    }, 300);
}

function Rise() {
    let distance = 0;
    const target = 150;
    const speed = 2;
    let love_top = parseFloat(window.getComputedStyle(love).top);

    const riseTimer = setInterval(() => {
        distance += speed;
        if (distance >= target) {
            clearInterval(riseTimer);
            showFinalMessage();
        }
        love.style.top = (love_top - distance) + "px";
        love.style.opacity = 1 - (distance / target * 0.5);
    }, 20);
}

function showFinalMessage() {
    messageContainer.classList.add('visible');
}
