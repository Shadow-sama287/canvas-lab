/**
 * Canvas Showcase App Controller
 * Interactive UI, Filter Engine, Drawer Manager, Native Canvas Execution Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    let currentCategory = 'all';
    let searchQuery = '';
    let activeProject = null;
    let activeRunnerInstance = null;
    let activeTweakValues = {};

    // Elements
    const projectsGrid = document.getElementById('projects-grid');
    const categoryPills = document.querySelectorAll('.pill-btn');
    const searchInput = document.getElementById('search-input');
    
    // Stats
    const statTotal = document.getElementById('stat-total');
    const statDeployed = document.getElementById('stat-deployed');
    const statSims = document.getElementById('stat-sims');

    // Drawer Elements
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const closeDrawerBtn = document.getElementById('close-drawer-btn');
    const drawerTitle = document.getElementById('drawer-title');
    const drawerBadge = document.getElementById('drawer-badge');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Drawer Demo Tab Elements
    const canvasContainer = document.getElementById('canvas-container');
    const tweakGrid = document.getElementById('tweak-grid');
    const tweakerPanel = document.getElementById('tweaker-panel');
    const resetCanvasBtn = document.getElementById('reset-canvas-btn');
    const fullscreenCanvasBtn = document.getElementById('fullscreen-canvas-btn');
    const cmdBox = document.getElementById('cmd-box');
    const cmdText = document.getElementById('cmd-text');
    const copyCmdBtn = document.getElementById('copy-cmd-btn');
    const liveExternalBtn = document.getElementById('live-external-btn');

    // Drawer Doc Tab Elements
    const docStory = document.getElementById('doc-story');
    const docLearnings = document.getElementById('doc-learnings');
    const docMath = document.getElementById('doc-math');
    const docCode = document.getElementById('doc-code');
    const githubLinkBtn = document.getElementById('github-link-btn');

    // Toast
    const toast = document.getElementById('toast');

    /* ==========================================
       1. INITIALIZATION & RENDER
       ========================================== */
    function init() {
        updateStats();
        renderProjects();
        initBackgroundCanvas();
        setupEventListeners();
    }

    function updateStats() {
        statTotal.textContent = PROJECTS_DATA.length;
        statDeployed.textContent = PROJECTS_DATA.filter(p => p.liveUrl || p.dockerCommand).length;
        statSims.textContent = PROJECTS_DATA.filter(p => p.category === 'simulations' || p.category === 'physics').length;
    }

    function renderProjects() {
        projectsGrid.innerHTML = '';

        const filtered = PROJECTS_DATA.filter(p => {
            const matchesCat = currentCategory === 'all' || p.category === currentCategory;
            const q = searchQuery.toLowerCase();
            const matchesQuery = !q || 
                p.title.toLowerCase().includes(q) || 
                p.shortDesc.toLowerCase().includes(q) || 
                p.tags.some(t => t.toLowerCase().includes(q));
            return matchesCat && matchesQuery;
        });

        if (filtered.length === 0) {
            projectsGrid.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
                    <i class="fa-solid fa-folder-open" style="font-size: 2.5rem; margin-bottom: 1rem;"></i>
                    <p>No projects match your search criteria.</p>
                </div>
            `;
            return;
        }

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = `project-card ${p.featured ? 'featured-card' : ''}`;
            
            let statusClass = 'local';
            if (p.status.includes('Deployed')) statusClass = 'deployed';
            else if (p.status.includes('Docker')) statusClass = 'docker';
            else if (p.status.includes('Repo')) statusClass = 'repo';

            card.innerHTML = `
                <div class="card-top">
                    <div class="card-header">
                        <h3 class="card-title">${p.title}</h3>
                        <span class="status-badge ${statusClass}">${p.status}</span>
                    </div>
                    <p class="card-desc">${p.shortDesc}</p>
                    <div class="tags-list">
                        ${p.tags.map(t => `<span class="tag-item">${t}</span>`).join('')}
                    </div>
                </div>
                <div class="card-bottom">
                    <span class="explore-btn">Explore & Run <i class="fa-solid fa-arrow-right"></i></span>
                    <div class="card-links">
                        ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" class="icon-link" onclick="event.stopPropagation()"><i class="fa-brands fa-github"></i></a>` : ''}
                        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" class="icon-link" onclick="event.stopPropagation()"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openDrawer(p));
            projectsGrid.appendChild(card);
        });
    }

    /* ==========================================
       2. EVENT LISTENERS (Search, Pills, Tabs)
       ========================================== */
    function setupEventListeners() {
        categoryPills.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryPills.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.getAttribute('data-category');
                renderProjects();
            });
        });

        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderProjects();
        });

        closeDrawerBtn.addEventListener('click', closeDrawer);
        drawerBackdrop.addEventListener('click', (e) => {
            if (e.target === drawerBackdrop) closeDrawer();
        });

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                btn.classList.add('active');
                const targetTab = btn.getAttribute('data-tab');
                document.getElementById(`tab-${targetTab}`).classList.add('active');
            });
        });

        resetCanvasBtn.addEventListener('click', () => {
            if (activeRunnerInstance && activeRunnerInstance.reinit) {
                activeRunnerInstance.reinit();
            } else if (activeProject) {
                startCanvasRunner(activeProject);
            }
        });

        fullscreenCanvasBtn.addEventListener('click', () => {
            if (canvasContainer.requestFullscreen) {
                canvasContainer.requestFullscreen();
            }
        });

        copyCmdBtn.addEventListener('click', () => {
            const textToCopy = cmdText.textContent;
            navigator.clipboard.writeText(textToCopy).then(() => {
                showToast("Command copied to clipboard!");
            });
        });
    }

    /* ==========================================
       3. DUAL-MODE DRAWER & RUNNER ENGINE
       ========================================== */
    function openDrawer(project) {
        activeProject = project;
        drawerTitle.textContent = project.title;

        let statusClass = 'local';
        if (project.status.includes('Deployed')) statusClass = 'deployed';
        else if (project.status.includes('Docker')) statusClass = 'docker';
        else if (project.status.includes('Repo')) statusClass = 'repo';
        drawerBadge.className = `status-badge ${statusClass}`;
        drawerBadge.textContent = project.status;

        // GitHub Link Button
        if (project.githubUrl) {
            githubLinkBtn.style.display = 'inline-flex';
            githubLinkBtn.href = project.githubUrl;
        } else {
            githubLinkBtn.style.display = 'none';
        }

        // Live External Link Button
        if (project.liveUrl) {
            liveExternalBtn.style.display = 'inline-flex';
            liveExternalBtn.href = project.liveUrl;
        } else {
            liveExternalBtn.style.display = 'none';
        }

        // Setup Command Box
        if (project.dockerCommand) {
            cmdBox.style.display = 'flex';
            cmdText.textContent = project.dockerCommand;
        } else if (project.githubUrl) {
            cmdBox.style.display = 'flex';
            cmdText.textContent = `git clone ${project.githubUrl}.git`;
        } else {
            cmdBox.style.display = 'none';
        }

        // Populate Doc Tab
        docStory.innerHTML = project.narrative.story;
        docLearnings.innerHTML = project.narrative.keyLearnings.map(l => `<li>${l}</li>`).join('');
        docMath.textContent = project.narrative.mathPhysics;
        if (window.katex) {
            try {
                window.katex.render(project.narrative.mathPhysics, docMath, { displayMode: true, throwOnError: false });
            } catch(e) {
                console.error(e);
            }
        }
        docCode.textContent = project.narrative.codeSnippet;

        // Reset Tweak Parameters & Controls
        activeTweakValues = {};
        tweakGrid.innerHTML = '';
        if (project.tweakParams) {
            tweakerPanel.style.display = 'block';
            Object.keys(project.tweakParams).forEach(key => {
                const config = project.tweakParams[key];
                activeTweakValues[key] = config.default;

                const ctrl = document.createElement('div');
                ctrl.className = 'tweak-control';
                ctrl.innerHTML = `
                    <label>${config.label}: <span id="val-${key}">${config.default}</span></label>
                    <input type="range" id="input-${key}" min="${config.min}" max="${config.max}" step="${config.step}" value="${config.default}">
                `;

                tweakGrid.appendChild(ctrl);

                // Slider Input Change Listener
                setTimeout(() => {
                    const inputEl = document.getElementById(`input-${key}`);
                    const valEl = document.getElementById(`val-${key}`);
                    if (inputEl) {
                        inputEl.addEventListener('input', (e) => {
                            const val = parseFloat(e.target.value);
                            valEl.textContent = val;
                            activeTweakValues[key] = val;
                        });
                    }
                }, 0);
            });
        } else {
            tweakerPanel.style.display = 'none';
        }

        // Launch Canvas Runner
        startCanvasRunner(project);

        // Open Backdrop
        drawerBackdrop.classList.add('active');
    }

    function closeDrawer() {
        drawerBackdrop.classList.remove('active');
        stopActiveRunner();
        activeProject = null;
    }

    function stopActiveRunner() {
        if (activeRunnerInstance && activeRunnerInstance.cleanup) {
            activeRunnerInstance.cleanup();
            activeRunnerInstance = null;
        }
        canvasContainer.innerHTML = '';
    }

    function startCanvasRunner(project) {
        stopActiveRunner();

        if (project.runnerType === 'iframe' && project.iframeUrl) {
            const iframe = document.createElement('iframe');
            iframe.src = project.iframeUrl;
            canvasContainer.appendChild(iframe);
        } else if (project.nativeScript) {
            const canvas = document.createElement('canvas');
            canvasContainer.appendChild(canvas);

            // Set internal rendering resolution
            canvas.width = canvasContainer.clientWidth || 760;
            canvas.height = canvasContainer.clientHeight || 420;

            const ctx = canvas.getContext('2d');
            activeRunnerInstance = project.nativeScript(canvas, ctx, activeTweakValues);
        }
    }

    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    /* ==========================================
       4. BACKGROUND HEADER CANVAS
       ========================================== */
    function initBackgroundCanvas() {
        const bgCanvas = document.getElementById('bg-canvas');
        if (!bgCanvas || !bgCanvas.parentElement) return;

        const ctx = bgCanvas.getContext('2d');
        let w = bgCanvas.width = bgCanvas.parentElement.clientWidth || 340;
        let h = bgCanvas.height = bgCanvas.parentElement.clientHeight || 180;

        window.addEventListener('resize', () => {
            if (bgCanvas.parentElement) {
                w = bgCanvas.width = bgCanvas.parentElement.clientWidth || 340;
                h = bgCanvas.height = bgCanvas.parentElement.clientHeight || 180;
            }
        });

        let increment = 0;
        function animateBg() {
            ctx.fillStyle = '#090d16';
            ctx.fillRect(0, 0, w, h);

            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            for (let i = 0; i < w; i += 4) {
                const y = h / 2 + Math.sin(i * 0.02 + increment) * 35 * Math.sin(increment * 0.5);
                ctx.lineTo(i, y);
            }
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            // Secondary wave line
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            for (let i = 0; i < w; i += 4) {
                const y = h / 2 + Math.cos(i * 0.015 - increment) * 25 * Math.cos(increment * 0.3);
                ctx.lineTo(i, y);
            }
            ctx.strokeStyle = 'rgba(192, 132, 252, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            increment += 0.02;
            requestAnimationFrame(animateBg);
        }
        animateBg();
    }

    // Launch
    init();
});
