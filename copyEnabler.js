(() => {
    'use strict';
    const payload = () => {
        // Create and append styles
        const style = document.createElement('style');
        style.textContent = `* {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
        }`;
        document.head.appendChild(style);

        const events = [
            'contextmenu', 'selectstart', 'dragstart',
            'mousedown', 'cut', 'copy', 'paste'
        ];

        // Clear document and body event handlers
        [document, document.body].forEach(target => {
            events.forEach(event => {
                target[`on${event}`] = null;
            });
        });

        // Prevent event propagation for selection-related events
        ['copy', 'cut', 'paste', 'select', 'selectstart'].forEach(event => {
            document.addEventListener(event, e => e.stopPropagation(), true);
        });

        // Extra protection for contextmenu
        setTimeout(() => {
            document.oncontextmenu = null;
        }, 2000);
    }

    // run on page load
    __runScriptOnProperty(
        "copyEnabler",
        payload
    )
})()

