/* Interactive project cards, accessible detail dialogs and category filtering. */
(function () {
    'use strict';

    var currentModal = null;
    var lastFocusedElement = null;

    function openModal(selector, trigger) {
        var modal = document.getElementById(selector.replace(/^#/, ''));
        if (!modal) return;

        lastFocusedElement = trigger || document.activeElement;
        currentModal = modal;
        modal.classList.add('show');
        modal.setAttribute('aria-hidden', 'false');
        modal.setAttribute('aria-modal', 'true');
        document.body.classList.add('modal-open');

        var closeButton = modal.querySelector('.modal-close');
        if (closeButton) closeButton.focus();
    }

    function closeModal() {
        if (!currentModal) return;

        currentModal.classList.remove('show');
        currentModal.setAttribute('aria-hidden', 'true');
        currentModal.removeAttribute('aria-modal');
        document.body.classList.remove('modal-open');
        currentModal = null;

        if (lastFocusedElement) lastFocusedElement.focus();
    }

    // Open a case when its card is activated.
    document.querySelectorAll('.project-card[data-target]').forEach(function (button) {
        button.addEventListener('click', function () {
            openModal(button.dataset.target, button);
        });
    });

    // Close dialogs with the close button, the backdrop or Escape.
    document.querySelectorAll('.modal').forEach(function (modal) {
        var closeButton = modal.querySelector('.modal-close');

        if (closeButton) {
            closeButton.addEventListener('click', closeModal);
        }

        modal.addEventListener('click', function (event) {
            if (event.target === modal) closeModal();
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeModal();

        // Keep keyboard focus inside the open dialog.
        if (event.key === 'Tab' && currentModal) {
            var focusable = currentModal.querySelectorAll(
                'button, a[href], input, select, textarea, [tabindex="0"]'
            );
            var first = focusable[0];
            var last = focusable[focusable.length - 1];

            if (!first || !last) return;

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    // A project link from the home page can open its matching case automatically.
    if (window.location.hash) {
        var targetCard = document.getElementById(window.location.hash.slice(1));
        if (targetCard && targetCard.classList.contains('work-card')) {
            var trigger = targetCard.querySelector('[data-target]');
            if (trigger) openModal(trigger.dataset.target, trigger);
        }
    }
}());

