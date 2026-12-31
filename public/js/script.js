document.addEventListener('DOMContentLoaded', () => {

    const forms = document.querySelectorAll('.needs-validation');

    forms.forEach(form => {

        form.addEventListener('submit', event => {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add('was-validated');

        }, false);

    });

    // Tax switch (only present on the listings page)
    const TAX_RATE = 0.18;
    const taxSwitch = document.getElementById('switchMdLabel');

    if (taxSwitch) {
        const updatePrices = () => {
            document.querySelectorAll('.price').forEach(el => {
                const base = Number(el.dataset.price);
                const total = taxSwitch.checked ? base * (1 + TAX_RATE) : base;
                el.textContent = total.toLocaleString('en-IN', { maximumFractionDigits: 2 });
            });
            document.querySelectorAll('.tax-info').forEach(el => {
                el.style.display = taxSwitch.checked ? 'inline' : 'none';
            });
        };

        taxSwitch.addEventListener('change', updatePrices);
        updatePrices();
    }

});