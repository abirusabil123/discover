/* Copyright (c) [2026] [Mohammad Sheraj] */
/* [Discover] is licensed under India PubL v1. */
/* You can use this software according to the terms and conditions of the India PubL v1. */
/* You may obtain a copy of India PubL v1 at: */
/*          https://github.com/abirusabil123/discover/blob/main/IndiaPubL1 */
/* THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND, */
/* EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT, */
/* MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE. */
/* See the India PubL v1 for more details. */

const DEFAULT_SETTINGS = {
    filterMode: 'lists',
    lists: {
        tagsAllowlist: '#daily',
        tagsBlocklist: '#optional',
        urlsAllowlist: '',
        urlsBlocklist: ''
    },
    individual: {
        blockedUrls: []
    },
    splashEnabled: false,
};

function getStoredSettings() {
    try {
        const saved = localStorage.getItem('discover-settings');
        if (!saved) {
            console.log("No persisted settings found.");
            return { ...DEFAULT_SETTINGS };
        }
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings() {
    try {
        const mode = document.querySelector('input[name="filter-mode"]:checked').value;
        localStorage.setItem('discover-settings', JSON.stringify({
            filterMode: mode,
            lists: {
                tagsAllowlist: document.getElementById('filter-tags-allowlist').value,
                tagsBlocklist: document.getElementById('filter-tags-blocklist').value,
                urlsAllowlist: document.getElementById('filter-urls-allowlist').value,
                urlsBlocklist: document.getElementById('filter-urls-blocklist').value,
            },
            individual: {
                blockedUrls: individualBlockedUrls
            },
            splashEnabled: document.getElementById('splash-toggle').checked,
        }));
    } catch (e) {
        console.warn('Could not save settings', e);
    }
}

function applySettings() {
    console.log('applySettings start.');
    try {
        const settings = getStoredSettings();
        const mode = settings.filterMode;
        const lists = settings.lists;
        individualBlockedUrls = settings.individual.blockedUrls;

        // set radio
        const modeRadio = document.querySelector(`input[name="filter-mode"][value="${mode}"]`);
        if (modeRadio) {
            modeRadio.checked = true;
        }

        const filterTagsAllowlist = document.getElementById('filter-tags-allowlist')
        const filterTagsBlocklist = document.getElementById('filter-tags-blocklist')
        const filterUrlsAllowlist = document.getElementById('filter-urls-allowlist')
        const filterUrlsBlocklist = document.getElementById('filter-urls-blocklist')
        if (filterTagsAllowlist && filterTagsBlocklist && filterUrlsAllowlist && filterUrlsBlocklist) {
            filterTagsAllowlist.value = lists.tagsAllowlist;
            filterTagsBlocklist.value = lists.tagsBlocklist;
            filterUrlsAllowlist.value = lists.urlsAllowlist;
            filterUrlsBlocklist.value = lists.urlsBlocklist;

            populateFilterModePage();
            loadLocalSubmittedLinks();
        }

        const splashToggle = document.getElementById('splash-toggle');
        if (splashToggle) {
            splashToggle.checked = settings.splashEnabled;
        }
    } catch (e) {
        console.warn('Could not load settings', e);
    }
}

function saveLocalSubmittedLink(linkData) {
    try {
        const existing = JSON.parse(localStorage.getItem('discover-local-submitted-links') || '[]');
        existing.push({
            name: linkData.name,
            url: linkData.url,
            description: linkData.description,
            tags: linkData.tags,
            submittedAt: new Date().toISOString()
        });
        localStorage.setItem('discover-local-submitted-links', JSON.stringify(existing));
    } catch (e) {
        console.warn('Could not persist submitted link locally', e);
    }
}

function getLocalSubmittedLinks() {
    try {
        return JSON.parse(localStorage.getItem('discover-local-submitted-links') || '[]');
    } catch (e) {
        return [];
    }
}

function loadLocalSubmittedLinks() {
    const container = document.getElementById('local-submitted-links');
    if (!container) return;

    const links = getLocalSubmittedLinks();
    container.innerHTML = '';

    if (links.length === 0) {
        container.innerHTML =
            '<p style="text-align:center;color:gray;padding:0.5rem;">No locally submitted links yet.</p>';
        return;
    }

    links.forEach((link, index) => {
        const row = document.createElement('div');
        row.className = 'individual-link-row';

        const info = document.createElement('div');
        info.className = 'individual-link-info';

        const name = document.createElement('span');
        name.className = 'individual-link-name';
        name.textContent = link.name || 'Untitled';

        const url = document.createElement('a');
        url.className = 'individual-link-url';
        url.href = link.url;
        url.target = '_blank';
        url.rel = 'noopener noreferrer';
        url.textContent = `(${link.url})`;

        info.appendChild(name);
        info.appendChild(document.createTextNode(' '));
        info.appendChild(url);

        const delBtn = document.createElement('button');
        delBtn.className = 'btn';
        delBtn.textContent = '🗑️';
        delBtn.style.cssText = 'margin-left:auto;padding:0.25rem 0.5rem;';
        delBtn.title = 'Remove from this device';
        delBtn.onclick = () => deleteLocalLink(index);

        row.appendChild(info);
        row.appendChild(delBtn);
        container.appendChild(row);
    });
}

function deleteLocalLink(index) {
    const links = getLocalSubmittedLinks();
    const link = links[index];
    if (!link) return;
    if (!confirm(`Remove "${link.name}" from this device?`)) return;
    links.splice(index, 1);
    localStorage.setItem('discover-local-submitted-links', JSON.stringify(links));
    loadLocalSubmittedLinks();
}

function clearLocalLinks() {
    if (!confirm('Clear all locally submitted links? This cannot be undone.')) return;
    localStorage.removeItem('discover-local-submitted-links');
    loadLocalSubmittedLinks();
}

function csvEscape(value) {
    if (value === undefined || value === null) return '';
    let s = Array.isArray(value) ? value.join(' ') : String(value);
    s = s.replace(/"/g, '""');
    if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r')) {
        s = `"${s}"`;
    }
    return s;
}

function downloadLocalLinksCSV() {
    const links = getLocalSubmittedLinks();
    if (links.length === 0) {
        alert('No local submitted links to download.');
        return;
    }

    const headers = ['name', 'url', 'description', 'tags', 'submittedAt'];
    const rows = [headers.join(',')];
    links.forEach(link => {
        rows.push(headers.map(h => csvEscape(link[h])).join(','));
    });

    const csv = rows.join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'discover-submitted-links.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}