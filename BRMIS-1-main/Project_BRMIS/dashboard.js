// Sidebar logic
let sidebar = document.querySelector(".sidebar");
let closeBtn = document.querySelector("#btn");
let searchBtn = document.querySelector(".bx-search");

// Select all navigation links and the home-section text container
const navLinks = document.querySelectorAll('.nav-list li a');
const homeSectionText = document.querySelector('.home-section .text');

closeBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    menuBtnChange();
});

searchBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    menuBtnChange();
});

function menuBtnChange() {
    if (sidebar.classList.contains("open")) {
        closeBtn.classList.replace("bx-menu", "bx-menu-alt-right");
    } else {
        closeBtn.classList.replace("bx-menu-alt-right", "bx-menu");
    }
}

// Function to set the active tab
function setActiveTab(selectedTab) {
    navLinks.forEach((link) => {
        link.parentElement.classList.remove('active');
    });
    selectedTab.parentElement.classList.add('active');
    const tabText = selectedTab.querySelector('.links_name').textContent;
    homeSectionText.textContent = tabText;
}

// Add click event listeners to all navigation links
navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default link behavior
        setActiveTab(link);
    });
});

// Set the default active tab (Dashboard) on page load
document.addEventListener('DOMContentLoaded', () => {
    const defaultTab = document.querySelector('.nav-list li a[data-section="dashboardSection"]');
    if (defaultTab) setActiveTab(defaultTab);
});

// Show/hide logout modal
function showLogoutModal() {
    const modal = document.getElementById('logoutModal');
    modal.style.display = 'flex';
}
function hideLogoutModal() {
    const modal = document.getElementById('logoutModal');
    modal.style.display = 'none';
}
function confirmLogout() {
    window.location.href = 'login.html';
}
document.getElementById('confirmLogout').addEventListener('click', confirmLogout);
document.getElementById('cancelLogout').addEventListener('click', hideLogoutModal);

// Section display and header logic
document.addEventListener('DOMContentLoaded', function () {
    const links = document.querySelectorAll('.nav-list a[data-section]');
    const sections = document.querySelectorAll('.content-section');

    function showSection(sectionId) {
        sections.forEach(section => {
            if (section.id === sectionId) {
                section.classList.add('active');
                section.style.display = 'block';
            } else {
                section.classList.remove('active');
                section.style.display = 'none';
            }
        });
        links.forEach(link => {
            link.parentElement.classList.toggle('active', link.getAttribute('data-section') === sectionId);
        });
    }

    // Header and Post Announcement Button logic
    const headerTitle = document.getElementById('dashboardHeaderTitle');
    const postBtn = document.getElementById('postAnnouncementBtn');
    const sectionTitles = {
        dashboardSection: 'BloodBank Record Management and Inventory System',
        inventorySection: 'Inventory Management',
        reservationSection: 'Reservation',
        newsSection: 'News & Updates',
        transcriptionSection: 'Transcription',
        summarySection: 'Summary Report',
        settingsSection: 'BloodBank Record Management and Inventory System',
    };
    function updateHeader(sectionId) {
        if (headerTitle) headerTitle.textContent = sectionTitles[sectionId] || '';
        if (postBtn) postBtn.style.display = (sectionId === 'dashboardSection') ? 'block' : 'none';
    }

    // Restore last active tab
    const savedSection = localStorage.getItem('activeSection') || 'dashboardSection';
    showSection(savedSection);
    updateHeader(savedSection);

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('data-section');
            showSection(target);
            localStorage.setItem('activeSection', target);
            updateHeader(target);
        });
    });

    // System Settings Panel logic (if present)
    const openSystemSettings = document.getElementById('openSystemSettings');
    const closeSystemSettings = document.getElementById('closeSystemSettings');
    const systemSettingsPanel = document.getElementById('systemSettingsPanel');
    if (openSystemSettings && closeSystemSettings && systemSettingsPanel) {
        openSystemSettings.addEventListener('click', function () {
            systemSettingsPanel.style.display = 'block';
        });
        closeSystemSettings.addEventListener('click', function () {
            systemSettingsPanel.style.display = 'none';
        });
    }

    // Accordion logic for settings
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function () {
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });

    // Dropdown logic for Inventory and Reservation
    const inventoryBtn = document.getElementById('inventoryDropdownBtn');
    const reservationBtn = document.getElementById('reservationDropdownBtn');
    const inventoryDropdown = document.getElementById('inventoryDropdown');
    const reservationDropdown = document.getElementById('reservationDropdown');

    function closeAllDropdowns() {
        if (inventoryDropdown && inventoryBtn) {
            inventoryDropdown.style.maxHeight = '0';
            inventoryBtn.parentElement.classList.remove('open');
        }
        if (reservationDropdown && reservationBtn) {
            reservationDropdown.style.maxHeight = '0';
            reservationBtn.parentElement.classList.remove('open');
        }
    }

    function toggleDropdown(btn, dropdown) {
        if (!btn || !dropdown) return;
        const parentLi = btn.parentElement;
        const isOpen = parentLi.classList.contains('open');
        closeAllDropdowns();
        if (!isOpen) {
            parentLi.classList.add('open');
            dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
        }
    }

    if (inventoryBtn && inventoryDropdown) {
        inventoryBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleDropdown(inventoryBtn, inventoryDropdown);
        });
    }
    if (reservationBtn && reservationDropdown) {
        reservationBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleDropdown(reservationBtn, reservationDropdown);
        });
    }

    document.addEventListener('click', function(e) {
        const sidebar = document.querySelector('.sidebar');
        if (!sidebar.contains(e.target)) {
            closeAllDropdowns();
        }
    });

    const closeBtn = document.querySelector("#btn");
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            setTimeout(() => {
                if (!document.querySelector('.sidebar').classList.contains('open')) {
                    closeAllDropdowns();
                }
            }, 100);
        });
    }
    document.querySelectorAll('.sidebar-dropdown a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.stopPropagation();
            closeAllDropdowns();
        });
    });
});

// Sidebar menu change logic
menuBtnChange();

searchBtn.addEventListener("click", () => {
    if (!sidebar.classList.contains("open")) {
        sidebar.classList.add("open");
        menuBtnChange();
    } else {
        document.querySelector(".sidebar input").focus();
    }
});

// Announcement popup logic
document.addEventListener("DOMContentLoaded", function () {
    const postBtn = document.getElementById("postAnnouncementBtn");
    const popup = document.getElementById("announcementPopup");
    const popupBody = document.getElementById("announcementPopupBody");
    const closeBtn = document.getElementById("closeAnnouncementPopup");

    if (postBtn) {
        postBtn.addEventListener("click", function () {
            popup.style.display = "flex";
            Promise.all([
                fetch("announcementbtn.html").then(res => res.text()),
                fetch("announcementbtn.css").then(res => res.text())
            ])
            .then(([html, css]) => {
                const bodyContent = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
                const styleTag = `<style>${css}</style>`;
                popupBody.innerHTML = styleTag + (bodyContent ? bodyContent[1] : html);
            })
            .catch(err => {
                popupBody.innerHTML = `<p style='color:red;'>Failed to load form. ${err.message}</p>`;
            });
        });
    }

    closeBtn?.addEventListener("click", function () {
        popup.style.display = "none";
        popupBody.innerHTML = "";
    });

    popup?.addEventListener("click", function (e) {
        if (e.target === popup) {
            popup.style.display = "none";
            popupBody.innerHTML = "";
        }
    });
});

// ===============================
// Inventory VIEW/ADD button groups logic
// ===============================
document.addEventListener('DOMContentLoaded', function () {
    const viewBtnGroup = document.getElementById('viewBtnGroup');
    const addBtnGroup = document.getElementById('addBtnGroup');
    const inventoryContentArea = document.getElementById('inventoryContentArea');

    function hideAllGroups() {
        if (viewBtnGroup) viewBtnGroup.style.display = 'none';
        if (addBtnGroup) addBtnGroup.style.display = 'none';
        if (inventoryContentArea) inventoryContentArea.innerHTML = "";
        document.querySelectorAll('style[data-view-dynamic-style],style[data-add-dynamic-style],script[data-view-dynamic-script]').forEach(link => link.remove());
    }

    // Show View Button Group when "View" is clicked in the Inventory dropdown
    document.getElementById('loadView')?.addEventListener('click', function (e) {
        e.preventDefault();
        hideAllGroups();
        if (viewBtnGroup) viewBtnGroup.style.display = 'flex';
    });
    // Show Add Button Group when "Add" is clicked in the Inventory dropdown
    document.getElementById('loadAdd')?.addEventListener('click', function (e) {
        e.preventDefault();
        hideAllGroups();
        if (addBtnGroup) addBtnGroup.style.display = 'flex';
    });
    // Hide all groups/content when leaving inventory section
    document.querySelectorAll('.nav-list a[data-section]').forEach(link => {
        link.addEventListener('click', function () {
            const section = this.getAttribute('data-section');
            if (section !== 'inventorySection') hideAllGroups();
        });
    });

    // =======================
    // VIEW logic - loads one CSS and one JS for all view actions
    // =======================
    document.getElementById('viewCollected')?.addEventListener('click', function () {
        loadViewSub('collectedUnits.html');
    });
    document.getElementById('viewDistributed')?.addEventListener('click', function () {
        loadViewSub('distributedUnits.html');
    });
    document.getElementById('viewDonor')?.addEventListener('click', function () {
        loadViewSub('donorInfo.html');
    });

    function loadViewSub(file) {
        if (!inventoryContentArea) return;
        inventoryContentArea.innerHTML = "<p style='padding:2em;text-align:center;color:#aaa;'>Loading...</p>";
        // Remove old view styles/scripts
        document.querySelectorAll('style[data-view-dynamic-style],script[data-view-dynamic-script]').forEach(link => link.remove());

        fetch(file)
            .then(res => res.text())
            .then(html => {
                const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
                inventoryContentArea.innerHTML = bodyMatch ? bodyMatch[1] : html;

                // Inject single CSS for view
                fetch('viewUnits.css')
                    .then(res => res.ok ? res.text() : '')
                    .then(css => {
                        const styleTag = document.createElement('style');
                        styleTag.setAttribute('data-view-dynamic-style', 'true');
                        styleTag.innerHTML = css;
                        document.head.appendChild(styleTag);
                    });

                // Inject single JS for view (always reloads script)
                const scriptTag = document.createElement('script');
                scriptTag.setAttribute('data-view-dynamic-script', 'true');
                scriptTag.src = 'viewUnits.js';
                scriptTag.onload = () => { /* callback if needed */ };
                document.body.appendChild(scriptTag);
            })
            .catch(err => {
                inventoryContentArea.innerHTML = `<p style='color:red;'>Failed to load: ${err.message}</p>`;
            });
    }

    // =======================
    // ADD logic (unchanged, loads separate CSS per add form)
    // =======================
    document.getElementById('btnCollected')?.addEventListener('click', function () {
        loadAddSubForm('collected.html');
    });
    document.getElementById('btnDonors')?.addEventListener('click', function () {
        loadAddSubForm('donor.html');
    });
    document.getElementById('btnDistributed')?.addEventListener('click', function () {
        loadAddSubForm('distributed.html');
    });

    function loadAddSubForm(file) {
        if (!inventoryContentArea) return;
        inventoryContentArea.innerHTML = "<p style='padding:2em;text-align:center;color:#aaa;'>Loading...</p>";
        document.querySelectorAll('style[data-add-dynamic-style]').forEach(link => link.remove());
        Promise.all([
            fetch(file).then(res => res.text()),
            fetch(file.replace('.html', '.css')).then(res => res.ok ? res.text() : '').catch(() => '')
        ])
        .then(([html, css]) => {
            const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
            inventoryContentArea.innerHTML = bodyMatch ? bodyMatch[1] : html;
            if (css) {
                const styleTag = document.createElement('style');
                styleTag.setAttribute('data-add-dynamic-style', 'true');
                styleTag.innerHTML = css;
                document.head.appendChild(styleTag);
            }
        })
        .catch(err => {
            inventoryContentArea.innerHTML = `<p style='color:red;'>Failed to load: ${err.message}</p>`;
        });
    }
});
