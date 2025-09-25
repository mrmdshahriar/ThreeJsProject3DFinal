window.jsfunction = {
    focusElement: (id) => {
        const element = document.getElementById(id);
        if (element == null) return;
        var evt = new MouseEvent('click', { bubbles: true, cancelable: true, view: window, detail: 1, screenX: 0, screenY: 0, clientX: 0, clientY: 0, ctrlKey: false, altKey: false, shiftKey: false, metaKey: false, button: 0, relatedTarget: null });
        if (element.tagName === 'DIV' && id.startsWith('txt') && id.endsWith('Date')) {
            setTimeout(() => { element.children[0].children[0].focus(); }, 0);
            element.children[0].children[1].dispatchEvent(evt);
        }
        else {
            setTimeout(() => { element.focus(); }, 0);
            element.dispatchEvent(evt);
        }
    },
    setCss: (file) => {
        var lang = document.getElementById('lang');
        if (lang) lang.remove();
        var link = document.createElement('link');
        link.href = 'css/' + file;
        link.type = 'text/css';
        link.rel = 'stylesheet';
        link.id = 'lang';
        document.getElementsByTagName('head')[0].appendChild(link);
    },
    setActiveTab: (menuOption) => {
        var active = document.getElementsByClassName('active-tab');
        if (active[0] != undefined)
            active[0].classList.remove('active-tab');
        active = document.getElementById(menuOption);
        active.classList.add('active-tab');
    },
    setLabel: (labels, roleCode) => {
        var menu = document.getElementById('context-menu');
        document.onclick = function (e) {
            menu.style.display = 'none';
        }
        var radios = document.getElementsByClassName('rz-radio-btn');
        for (var i = 0; i < radios.length; i++) {
            var id = radios.item(i).id;
            radios.item(i).getElementsByClassName('rz-radiobutton-label').item(0).setAttribute('id', radios.item(i).getAttribute('data-id'));
            radios.item(i).getElementsByClassName('rz-radiobutton-label').item(0).setAttribute('for', id);
            radios.item(i).removeAttribute('id');
            radios.item(i).children[0].children[0].children[0].setAttribute('id', id);
        }
        var dropdowns = document.querySelectorAll('[id^="ddl"]');
        for (var i = 0; i < dropdowns.length; i++) {
            if (dropdowns.item(i).tagName !== 'DIV') continue;
            var id = dropdowns.item(i).id;
            dropdowns.item(i).removeAttribute('id');
            dropdowns.item(i).children[0].children[0].setAttribute('id', id);
        }
        for (var i = 0; i < labels.length; i++) {
            var label = document.getElementById(labels[i].t_LABEL_NAME);
            if (label !== null) {
                var allLabels = document.querySelectorAll('#' + labels[i].t_LABEL_NAME);
                for (var label of allLabels) {
                    if (label !== null) {
                        label.innerHTML = labels[i].t_LABEL_TEXT;
                        if (roleCode === '0001') {
                            label.oncontextmenu = function (e) {
                                e.preventDefault();
                                menu.style.left = e.pageX + 'px';
                                menu.style.top = e.pageY + 'px';
                                menu.style.display = 'block';
                                var menuitem = menu.getElementsByTagName('a')[0];
                                menuitem.onclick = function () {
                                    DotNet.invokeMethodAsync("HIS.Client", "ChangeLabel", e.target.id);
                                    return false;
                                }
                            }
                        }
                        if (label.parentElement.classList.length === 0) {
                            label.parentElement.classList.add('labelAlign');
                            //if (label.parentElement.tagName === 'TD' && label.parentElement.cellIndex !== 0)
                            //    label.parentElement.classList.add('labelSpacing');
                        }
                    }
                }
            }
        }
    },
    getLabelText: (labelId) => {
        return document.getElementById(labelId) != null ? document.getElementById(labelId).innerHTML : labelId;
    },
    changeLabel: (labelData) => {
        var labelsInScreen = document.querySelectorAll('#' + labelData.t_LABEL_NAME);
        for (var label of labelsInScreen) {
            if (label !== null) {
                label.innerHTML = labelData.t_LABEL_TEXT;
            }
        }
    },
    setDropDownTitle: () => {
        var labels = document.getElementsByClassName('rz-dropdown-label rz-inputtext');
        for (var i = 0; i < labels.length; i++) {
            if (labels[i].innerHTML.trim() !== '&nbsp;' && labels[i].innerHTML.trim().length > 0)
                labels[i].setAttribute('title', new DOMParser().parseFromString(labels[i].innerHTML.replaceAll('<!--!-->', '',).trim(), "text/html").documentElement.textContent);
        }
    },
    changeChartLabelsToPercent: (total) => {
        setTimeout(() => {
            var chartLabels = document.getElementsByClassName('rz-series-data-label');
            if (chartLabels.length > 0) {
                for (var i = 0; i < chartLabels.length; i++)
                    chartLabels[i].innerHTML = (parseFloat(chartLabels[i].innerHTML) * 100 / total).toFixed(2) + "%";
            }
        }, 100);
    },
    openPDF: (fileName) => {
        window.open(fileName, "pooup", "location=1, status=1, scrollbars=1");
    },
    printReport: (report) => {
        window.open(report, "pooup", "location=1, status=1, scrollbars=1");
    },
    openReportMultiTab: (report, reportNo) => {
        window.open(report, "pooup" + reportNo, "location=reportNo, status=1, scrollbars=1");
    },
    saveAsFile: (fileName, byteBase64) => {
        var link = this.document.createElement('a');
        link.download = fileName;
        link.href = "data:application/octet-stream;base64," + byteBase64;
        this.document.body.appendChild(link);
        link.click();
        this.document.body.removeChild(link);
    },
    triggerDownload: (dataUrl, fileName) => {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },
    clearFilter: (gridId) => {
        var grid = document.getElementById(gridId);
        if (grid) {
            var elements = grid.getElementsByClassName('rz-cell-filter-label');
            for (var i = 0; i < elements.length; i++) {
                if (elements[i].childElementCount > 0) {
                    if (elements[i].children[0].tagName == 'INPUT') {
                        elements[i].children[0].value = '';
                        elements[i].children[0].dispatchEvent(new Event('change'));
                    }
                    if (elements[i].children[0].tagName == 'DIV') {
                        var clear = elements[i].children[0].getElementsByClassName('rz-dropdown-clear-icon');
                        if (clear.length > 0)
                            clear[0].click();
                    }
                }
            }
        }
    },
    addClickListener: (elementId) => {
        const listener = function (event) {
            const element = document.getElementById(elementId);
            if (!element) {
                jsfunction.hideCalender(elementId);
                document.removeEventListener('click', listener);
                return;
            }
            if (!element.getAttribute('data-org-parent'))
                element.setAttribute('data-org-parent', element.parentElement.id);
            const parent = document.getElementById(element.getAttribute('data-org-parent'));
            if (!parent) {
                jsfunction.hideCalender(elementId);
                document.removeEventListener('click', listener);
                return;
            }
            var rect = parent.getBoundingClientRect();
            element.remove();
            var lang = document.getElementsByClassName('info-text')[1].innerHTML === 'English' ? '1' : '2';
            if (!element.style.cssText.includes('; top:') || !element.style.cssText.includes('px; left:')) {
                element.style.left = lang === '2' ? rect.left + 'px' : (rect.right - 211) + 'px';
                element.style.top = rect.bottom + 'px';
                element.style.display = 'block';
            }
            else
                element.style.display = 'none';
            document.body.appendChild(element);
            if (event.target.classList.contains('no-close')) return;
            if (event.target.parentNode && event.target.parentNode.classList && event.target.parentNode.classList.contains('date-picker')) return;
            jsfunction.hideCalender(elementId);
            document.removeEventListener('click', listener);
        };
        document.addEventListener('click', listener);
    },
    hideCalender: (elementId) => {
        const element = document.getElementById(elementId);
        if (element) element.style.display = 'none';
    },
    tiltModule: () => {
        setTimeout(() => { VanillaTilt.init(document.querySelectorAll('.module-item'), { max: 25, speed: 400 }); }, 500);
    },
    tiltMenu: () => {
        setTimeout(() => { VanillaTilt.init(document.querySelectorAll('.link'), { max: 10, speed: 400 }); }, 500);
    },
    addKeyDownListener: (gridId, elementId) => {
        const grid = document.getElementById(gridId);
        if (grid) {
            const filters = grid.querySelectorAll('span.rz-cell-filter-label>input.filter-textbox');
            const initialFilterValues = [];
            for (var i = 0; i < filters.length; i++)
                initialFilterValues[i] = filters[i].value;
            let rows = grid.querySelectorAll('tr.rz-data-row');
            let currentIndex = Array.from(rows).findIndex(row => row.classList.contains('highlight-row'));
            const keyDownHandler = (event) => {
                rows = grid.querySelectorAll('tr.rz-data-row');
                if (['ArrowUp', 'ArrowDown'].includes(event.key)) {
                    if (currentIndex >= 0) rows[currentIndex].classList.remove('highlight-row');
                    if (event.key === 'ArrowUp' && currentIndex >= 0) {
                        currentIndex--;
                        if (currentIndex == -1) {
                            const prevButtons = grid.querySelectorAll('a.rz-pager-prev.rz-pager-element');
                            if (prevButtons) {
                                if (!prevButtons[0].classList.contains('rz-state-disabled')) {
                                    prevButtons[0].click();
                                    currentIndex = rows.length - 1;
                                }
                                else
                                    currentIndex = 0;
                            }
                        }
                    }
                    if (event.key === 'ArrowDown' && currentIndex < rows.length) {
                        currentIndex++;
                        if (currentIndex == rows.length) {
                            const nextButtons = grid.querySelectorAll('a.rz-pager-next.rz-pager-element');
                            if (nextButtons) {
                                if (!nextButtons[0].classList.contains('rz-state-disabled')) {
                                    nextButtons[0].click();
                                    currentIndex = 0;
                                }
                                else
                                    currentIndex = rows.length - 1;
                            }
                        }
                    }
                    if (currentIndex >= 0) rows[currentIndex].classList.add('highlight-row');
                    event.preventDefault();
                }
                if (['Enter', 'NumpadEnter'].includes(event.key)) {
                    for (var i = 0; i < filters.length; i++) {
                        if (initialFilterValues[i] !== filters[i].value) {
                            initialFilterValues[i] = filters[i].value;
                            return;
                        }
                    }
                    const highlightedRow = Array.from(rows).find(row => row.classList.contains('highlight-row'));
                    if (highlightedRow) {
                        highlightedRow.click();
                        const element = document.getElementById(elementId);
                        if (element) setTimeout(() => { element.focus(); }, 0);
                    }
                    event.preventDefault();
                }
            };
            grid._keyDownHandler = keyDownHandler;
            grid.addEventListener('keydown', keyDownHandler);
        }
    },
    setHighlighedRow: (gridId, selectedIndex) => {
        const grid = document.getElementById(gridId);
        if (grid) {
            const rows = grid.querySelectorAll('tr.rz-data-row');
            for (var i = 0; i < rows.length; i++)
                rows[i].classList.remove('highlight-row');
            rows[selectedIndex].classList.add('highlight-row');
        }
    },
    removeKeyDownListener: (gridId) => {
        const grid = document.getElementById(gridId);
        if (grid && grid._keyDownHandler) {
            grid.removeEventListener('keydown', grid._keyDownHandler);
            delete grid._keyDownHandler;
        }
    }
}

var timer;
document.onmousedown = resetTimer;
document.onkeydown = resetTimer;

function resetTimer() {
    clearInterval(timer);
    timer = setTimeout(logout, 900000); //900000 = 15 minutes
}

function logout() {
    if (DotNet)
        DotNet.invokeMethodAsync("HIS.Client", "Logout");
}

document.querySelector('body')?.addEventListener('keydown', function (event) {
    if (['Enter', 'NumpadEnter'].includes(event.key)) {
        var evt = new MouseEvent('click', { bubbles: true, cancelable: true, view: window, detail: 1, screenX: 0, screenY: 0, clientX: 0, clientY: 0, ctrlKey: false, altKey: false, shiftKey: false, metaKey: false, button: 0, relatedTarget: null });
        const element = event.target;
        if (element.tagName === 'TEXTAREA') return;
        const elements = document.querySelectorAll(`[id^="txt"], [id^="dtp"], [id^="ddl"], [id^="chk"], [id^="rdo"]`);
        const length = elements.length;
        if (length) {
            for (let i = 0; i < length; i++) {
                if (element === elements[i] || element.parentElement.parentElement.id === elements[i].id) {
                    if (i + 1 < length) {
                        elements[i + 1].focus();
                        elements[i + 1].dispatchEvent(evt);
                    }
                }
            }
        }
        if (element.id != 'txtPassword')
            event.preventDefault();
        if (element.type === 'text' && element.parentElement.tagName === 'SPAN' && element.parentElement.classList.contains('rz-cell-filter-label')) {
            element.blur();
            element.focus();
        }
    }
});