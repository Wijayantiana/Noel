* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    overflow: hidden;
    background: #071b14;
}

.scene {
    width: 100vw;
    height: 100vh;
    position: relative;
    overflow: hidden;

    background:
        radial-gradient(
            ellipse at center,
            #17452e 0%,
            #0b291d 55%,
            #04140e 100%
        );
}

/* Soft golden light */

.glow {
    position: absolute;
    width: 500px;
    height: 500px;

    top: 10%;
    left: 50%;

    transform: translateX(-50%);

    background: radial-gradient(
        circle,
        rgba(255, 211, 120, 0.18),
        transparent 70%
    );

    filter: blur(35px);
}

/* Mistletoe */

.mistletoe {
    position: absolute;

    width: 300px;

    top: 5%;
    left: 50%;

    transform: translateX(-50%);

    animation: mistletoeMove 5s ease-in-out infinite;
}

.mistletoe img {
    width: 100%;
    height: auto;
    object-fit: contain;

    filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
}

/* Ornaments */

.ornament {
    position: absolute;

    width: 190px;

    transform-origin: 50% 0%;
}

.ornament img {
    width: 100%;
    height: auto;
    object-fit: contain;

    filter: drop-shadow(0 15px 20px rgba(0,0,0,0.4));
}

/* Red ornament */

.red {
    top: 25%;
    left: 30%;

    animation: swing 5s ease-in-out infinite;
}

/* Green ornament */

.green {
    top: 25%;
    left: 58%;

    animation: swing 5s ease-in-out infinite;
    animation-delay: -2.5s;
}

/* Hanging strings */

.string {
    position: absolute;

    width: 2px;
    height: 100px;

    background: linear-gradient(
        to bottom,
        #d9b56c,
        #f7e3a5
    );

    left: 50%;
    bottom: 100%;
}

/* Animations */

@keyframes swing {

    0%, 100% {
        transform: rotate(-8deg);
    }

    50% {
        transform: rotate(8deg);
    }

}

@keyframes mistletoeMove {

    0%, 100% {
        translate: -50% 0;
    }

    50% {
        translate: -50% -8px;
    }

}
