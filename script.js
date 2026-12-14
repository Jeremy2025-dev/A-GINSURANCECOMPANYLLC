document.addEventListener('DOMContentLoaded', () => {
    // Referencias al Modal de Cotización
    const modal = document.getElementById('quoteModal');
    const openBtnNav = document.getElementById('openQuoteBtnNav');
    const openBtnHero = document.getElementById('openQuoteBtnHero');
    const closeBtn = document.getElementById('closeModalBtn');
    const form = document.getElementById('insurance-form');

    // Apertura y Cierre
    const openModal = () => modal.style.display = 'flex';
    const closeModal = () => modal.style.display = 'none';

    openBtnNav.addEventListener('click', openModal);
    openBtnHero.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);

    // Cerrar si hace clic fuera del modal
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Envío del formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value;
        const tipoSeguro = document.getElementById('tipo-seguro').value;

        alert(`¡Gracias ${nombre}! Hemos recibido tu solicitud para ${tipoSeguro}. Un agente de A&G Insurance Company LLC te contactará muy pronto.`);
        form.reset();
        closeModal();
    });
});