function __runScriptOnProperty(
    propName,
    payload
) {
    "use strict"

    async function getSettings(domain) {
        return new Promise((resolve) => {
            (typeof browser !== 'undefined' ? browser : chrome).storage.local.get(domain, (data) => {
                const settings = data[domain] || {focusBlocker: false, copyEnabler: false};
                resolve(settings);
            });
        });
    }

    (async () => {
        const prop = (await getSettings(location.hostname))[propName]
        if (prop) payload()
    })()
}