const api = typeof browser !== 'undefined' ? browser : chrome;

async function getCurrentDomain() {
    const tabs = await api.tabs.query({ active: true, currentWindow: true });
    const url = new URL(tabs[0].url);
    return url.hostname;
}

async function loadSettings(domain) {
    const data = await api.storage.local.get(domain);
    const settings = data[domain] || { focusBlocker: false, copyEnabler: false };
    document.getElementById('focusBlocker').checked = settings.focusBlocker;
    document.getElementById('copyEnabler').checked = settings.copyEnabler;
}

async function saveSettings(domain, settings) {
    await api.storage.local.set({ [domain]: settings });
}

document.addEventListener('DOMContentLoaded', async () => {
    const domain = await getCurrentDomain();
    document.getElementById('domain').textContent = domain;
    await loadSettings(domain);

    document.getElementById('focusBlocker').addEventListener('change', async (e) => {
        const settings = {
            focusBlocker: e.target.checked,
            copyEnabler: document.getElementById('copyEnabler').checked
        };
        await saveSettings(domain, settings);
    });

    document.getElementById('copyEnabler').addEventListener('change', async (e) => {
        const settings = {
            focusBlocker: document.getElementById('focusBlocker').checked,
            copyEnabler: e.target.checked
        };
        await saveSettings(domain, settings);
    });

    document.getElementById('reloadButton').addEventListener('click', async () => {
        const tabs = await api.tabs.query({ active: true, currentWindow: true });
        if (tabs[0]?.id) {
            await api.tabs.reload(tabs[0].id);
        }
    });
});