
document.addEventListener('DOMContentLoaded', () => {
    const initOverlay = document.getElementById('init-sequence');
    const initLines = [
        document.getElementById('init-line-1'),
        document.getElementById('init-line-2'),
        document.getElementById('init-line-3')
    ];
    // PROJECT MANAGEMENT DATA
    const hardcodedProjects = [
        {
            id: "hardcoded-1",
            title: "PROJECT: QUANT LENS",
            desc: "Built a Python-based financial data analysis project to download and process historical stock market data for time-series analysis and visualization.",
            tech: "PYTHON, Y-FINANCE, MATPLOTLIB"
        },
        {
            id: "hardcoded-2",
            title: "PROJECT: JARVIS-LITE",
            desc: "A lightweight voice assistant with personalized workspace automation.",
            tech: "PYTHON, OPENAI, RUST"
        }
    ];

    let userProjects = JSON.parse(localStorage.getItem('stark_projects')) || [];
    let deletedHardcodedIds = JSON.parse(localStorage.getItem('deleted_hardcoded_ids')) || [];
    let isAdmin = false;

    const renderProjects = () => {
        const grid = document.querySelector('.project-grid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        // Filter out deleted hardcoded projects
        const activeHardcoded = hardcodedProjects.filter(p => !deletedHardcodedIds.includes(p.id));
        const allProjects = [...activeHardcoded, ...userProjects];
        
        allProjects.forEach((proj, index) => {
            const isUserProj = index >= activeHardcoded.length;
            const actualIndex = isUserProj ? index - activeHardcoded.length : index;
            
            const card = document.createElement('div');
            card.className = 'project-card hud-panel';
            card.innerHTML = `
                <h3 class="project-title">${proj.title}</h3>
                <p class="project-desc">${proj.desc}</p>
                <div class="project-meta">
                    ${proj.tech.split(',').map(t => `<span>[ ${t.trim()} ]</span>`).join(' ')}
                </div>
                <div class="card-actions">
                    <button class="btn-stark small">VIEW SPECS</button>
                </div>
            `;
            
            // Re-apply hover listeners
            card.addEventListener('mouseenter', () => {
                card.style.borderColor = 'var(--arc-blue)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.borderColor = 'rgba(0, 229, 255, 0.2)';
            });
            
            grid.appendChild(card);
        });
    };

    const renderAdminProjectList = () => {
        const adminList = document.getElementById('admin-project-list');
        if (!adminList) return;

        adminList.innerHTML = '';
        const activeHardcoded = hardcodedProjects.filter(p => !deletedHardcodedIds.includes(p.id));
        const allProjects = [...activeHardcoded, ...userProjects];

        allProjects.forEach((proj, index) => {
            const isUserProj = index >= activeHardcoded.length;
            const actualIndex = isUserProj ? index - activeHardcoded.length : index;

            const item = document.createElement('div');
            item.className = 'admin-list-item';
            item.innerHTML = `
                <span>${proj.title}</span>
                <button class="btn-stark small btn-delete" data-id="${proj.id || ''}" data-index="${actualIndex}" data-type="${isUserProj ? 'user' : 'hardcoded'}">DELETE</button>
            `;
            adminList.appendChild(item);
        });

        // Add event listeners for delete buttons in the admin list
        adminList.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const type = btn.getAttribute('data-type');
                const index = parseInt(btn.getAttribute('data-index'));
                const id = btn.getAttribute('data-id');

                if (confirm("CONFIRM DELETION OF THIS ASSET?")) {
                    if (type === 'user') {
                        userProjects.splice(index, 1);
                        localStorage.setItem('stark_projects', JSON.stringify(userProjects));
                    } else {
                        deletedHardcodedIds.push(id);
                        localStorage.setItem('deleted_hardcoded_ids', JSON.stringify(deletedHardcodedIds));
                    }
                    renderProjects();
                    renderAdminProjectList();
                }
            });
        });
    };

    // Initial render
    renderProjects();

    // INITIALIZATION SEQUENCE
    const runInit = async () => {
        for (let i = 0; i < initLines.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 800));
            initLines[i].style.opacity = '1';
            initLines[i].style.transform = 'translateY(0)';
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
        initOverlay.style.opacity = '0';
        setTimeout(() => {
            initOverlay.style.display = 'none';
            document.body.style.overflowY = 'auto';
        }, 1000);
    };

    // Smooth Scroll and Click Sound
    document.querySelectorAll('.nav-item').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Hover effect and Sound for Buttons and Cards
    const interactiveElements = document.querySelectorAll('.btn-stark, .project-card, .nav-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {});
        el.addEventListener('click', () => {});
    });

    // Hover effect for Project Cards (Visual only, sound handled above)
    const cards = document.querySelectorAll('.project-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'var(--arc-blue)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'rgba(0, 229, 255, 0.2)';
        });
    });

    // Form submission simulation
    const form = document.querySelector('.stark-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = 'UPLOADING...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'TRANSMISSION COMPLETE';
                btn.style.borderColor = 'var(--iron-gold)';
                btn.style.color = 'var(--iron-gold)';
                
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.borderColor = 'var(--arc-blue)';
                    btn.style.color = 'var(--arc-blue)';
                    form.reset();
                }, 3000);
            }, 2000);
        });
    }

    // MOBILE MENU LOGIC
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ADMINISTRATIVE LOGIC
    const adminLink = document.getElementById('admin-link');
    const authOverlay = document.getElementById('auth-overlay');
    const adminConsole = document.getElementById('admin-console');
    const authSubmit = document.getElementById('auth-submit');
    const authClose = document.getElementById('auth-close');
    const adminClose = document.getElementById('admin-close');
    const adminPass = document.getElementById('admin-pass');
    const projectForm = document.getElementById('project-form');

    const ACCESS_CODE = "STARK2026";

    adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        authOverlay.style.display = 'flex';
        adminPass.focus();
    });

    authClose.addEventListener('click', (e) => {
        e.preventDefault();
        authOverlay.style.display = 'none';
        adminPass.value = '';
    });

    const handleAuth = (e) => {
        if (e) e.preventDefault();
        if (adminPass.value === ACCESS_CODE) {
            isAdmin = true;
            authOverlay.style.display = 'none';
            adminConsole.style.display = 'flex';
            adminLink.innerText = "UPDATE PROJECTS";
            adminLink.classList.add('glow-text-gold');
            adminPass.value = '';
            renderAdminProjectList();
        } else {
            adminPass.style.borderColor = 'var(--iron-red)';
            setTimeout(() => adminPass.style.borderColor = '', 1000);
            adminPass.value = '';
            alert("ACCESS DENIED: INVALID CLEARANCE CODE");
        }
    };

    authSubmit.addEventListener('click', handleAuth);
    
    adminPass.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAuth(e);
    });

    const exitAdmin = () => {
        isAdmin = false;
        adminLink.innerText = "UPDATE PROJECTS";
        adminLink.classList.remove('glow-text-gold');
        adminConsole.style.display = 'none';
    };

    // Modify the adminLink click behavior
    adminLink.onclick = null; 
    adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        authOverlay.style.display = 'flex';
        adminPass.focus();
    });

    adminClose.addEventListener('click', () => {
        exitAdmin();
    });

    projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const newProject = {
            title: document.getElementById('proj-title').value,
            desc: document.getElementById('proj-desc').value,
            tech: document.getElementById('proj-tech').value
        };

        userProjects.push(newProject);
        localStorage.setItem('stark_projects', JSON.stringify(userProjects));
        
        renderProjects();
        renderAdminProjectList();
        projectForm.reset();
        
        // Don't close, just scroll to the list to show it's added
        document.getElementById('admin-project-list').scrollIntoView({ behavior: 'smooth' });
    });

    // Start sequence
    document.body.style.overflowY = 'hidden';
    runInit();
});
