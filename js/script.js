// =========================================
// DAMBRAS AERO
// SCRIPT PRINCIPAL
// =========================================

// --------------------------
// CONTADORES
// --------------------------

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const target = Number(
        counter.getAttribute("data-target")
    );

    let current = 0;

    const updateCounter = () => {

        const increment = target / 100;

        if(current < target){

            current += increment;

            counter.innerText =
            Math.ceil(current);

            requestAnimationFrame(
                updateCounter
            );

        }else{

            counter.innerText = target;
        }

    };

    updateCounter();

});

// --------------------------
// REVEAL AO SCROLL
// --------------------------

const revealElements = document.querySelectorAll(
`
.game-card,
.game-card-big,
.feature-card,
.stat-card,
.about-card,
.tech-card,
.timeline-item,
.achievement,
.faq-card,
.contact-info,
.contact-form-card,
.mission-card,
.cta-box
`
);

revealElements.forEach(el => {
    el.classList.add("hidden-reveal");
});

const revealObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add(
                "revealed"
            );

        }

    });

},
{
    threshold:0.15
}

);

revealElements.forEach(el=>{
    revealObserver.observe(el);
});

// --------------------------
// HEADER DINÂMICO
// --------------------------

const header =
document.querySelector("header");

window.addEventListener(
"scroll",
()=>{

    if(window.scrollY > 80){

        header.style.background =
        "rgba(255,255,255,0.30)";

        header.style.backdropFilter =
        "blur(25px)";

    }else{

        header.style.background =
        "rgba(255,255,255,0.15)";

    }

}
);

// --------------------------
// PARALLAX
// --------------------------

const globe =
document.querySelector(".main-globe");

window.addEventListener(
"mousemove",
(event)=>{

    if(!globe) return;

    const x =
    (window.innerWidth / 2
    - event.clientX) / 30;

    const y =
    (window.innerHeight / 2
    - event.clientY) / 30;

    globe.style.transform =
    `translate(${x}px, ${y}px)`;
}
);

// --------------------------
// EFEITO NOS BOTÕES
// --------------------------

const buttons =
document.querySelectorAll(
"button"
);

buttons.forEach(btn=>{

    btn.addEventListener(
    "mouseenter",
    ()=>{

        btn.style.transform =
        "translateY(-4px) scale(1.03)";
    });

    btn.addEventListener(
    "mouseleave",
    ()=>{

        btn.style.transform =
        "translateY(0) scale(1)";
    });

});

// --------------------------
// BOLHAS DINÂMICAS
// --------------------------

const bubbleContainer =
document.querySelector(".bubbles");

function createBubble(){

    if(!bubbleContainer) return;

    const bubble =
    document.createElement("span");

    const size =
    Math.random() * 60 + 20;

    bubble.style.width =
    `${size}px`;

    bubble.style.height =
    `${size}px`;

    bubble.style.left =
    `${Math.random()*100}%`;

    bubble.style.bottom =
    "-100px";

    bubble.style.position =
    "absolute";

    bubble.style.borderRadius =
    "50%";

    bubble.style.background =
    "radial-gradient(circle at 30% 30%, rgba(255,255,255,.9), rgba(255,255,255,.1))";

    bubble.style.border =
    "1px solid rgba(255,255,255,.4)";

    bubble.style.animation =
    `bubbleFloat ${
        Math.random()*10+15
    }s linear forwards`;

    bubbleContainer.appendChild(
        bubble
    );

    setTimeout(()=>{

        bubble.remove();

    },30000);

}

setInterval(
createBubble,
2500
);

// --------------------------
// SAUDAÇÃO
// --------------------------

const hour =
new Date().getHours();

let greeting =
"Bem-vindo";

if(hour < 12){

    greeting =
    "Bom dia";

}else if(hour < 18){

    greeting =
    "Boa tarde";

}else{

    greeting =
    "Boa noite";
}

console.log(
`${greeting} ao Dambras Aero!`
);

// --------------------------
// PRELOAD DE IMAGENS
// --------------------------

const preloadImages = [

"assets/logo.png",
"assets/fundo.jpg"

];

preloadImages.forEach(src=>{

    const img =
    new Image();

    img.src = src;

});

// --------------------------
// EASTER EGG
// --------------------------

let keys = [];

document.addEventListener(
"keydown",
(e)=>{

    keys.push(
        e.key.toLowerCase()
    );

    if(keys.length > 10){

        keys.shift();
    }

    if(
        keys.join("")
        .includes("dambras")
    ){

        document.body.style.filter =
        "hue-rotate(45deg)";

        alert(
        "🌎 Modo Dambras Aero ativado!"
        );

    }

});

// =========================================
// FIM DO SCRIPT
// =========================================