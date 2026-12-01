
// =================================
// CURSOR METÁLICO PERSONALIZADO
// =================================

const possuiMouse = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
);

if (possuiMouse.matches) {

    const cursor = document.createElement('img');

    cursor.className = 'cursor-metalico';
    cursor.src = 'assets/images/cursor.png';
    cursor.alt = '';

    cursor.setAttribute('aria-hidden', 'true');

    document.body.appendChild(cursor);

    cursor.addEventListener('load', () => {

        document.addEventListener('mousemove', (evento) => {

            document.documentElement.classList.add('cursor-ativo');

            cursor.style.transform =
                `translate3d(${evento.clientX}px, ${evento.clientY}px, 0)`;

            cursor.style.opacity = '1';

        });

        document.addEventListener('mouseleave', () => {

            cursor.style.opacity = '0';

            document.documentElement.classList.remove('cursor-ativo');

        });

        window.addEventListener('blur', () => {

            cursor.style.opacity = '0';

            document.documentElement.classList.remove('cursor-ativo');

        });

    });

}

// =================================
// LINKS DE SEÇÕES EM DESENVOLVIMENTO
// =================================

document.querySelectorAll('.menu a').forEach(link => {

    link.addEventListener('click', evento => {

        const destino = document.querySelector(
            link.getAttribute('href')
        );

        if (!destino) {
            evento.preventDefault();
        }

    });

});
// Animações e interações do portfólio
