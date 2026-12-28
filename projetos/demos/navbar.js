function renderNavBar(activeTab) {
    const isReservatorios = activeTab === 'reservatorios';
    const isGerador = activeTab === 'gerador';
    const isResumo = activeTab === 'resumo';

    const navBarHTML = `
<header id="topNavBarHeader" class="fixed top-0 left-0 w-full z-50 bg-surface dark:bg-surface border-b border-outline-variant dark:border-outline shadow-xs">
    <!-- Linha Principal Superior -->
    <div class="h-[52px] md:h-[64px] flex justify-between items-center px-3 sm:px-6">
        <div class="flex items-center gap-2 sm:gap-8 h-full min-w-0 flex-1 sm:flex-initial">
            <div class="flex items-center gap-2 min-w-0">
                <span class="material-symbols-outlined text-primary text-[22px] sm:text-[26px] shrink-0">precision_manufacturing</span>
                <span class="font-headline-md text-[14px] xs:text-[15px] sm:text-headline-md font-bold text-on-surface dark:text-inverse-on-surface tracking-tight truncate">
                    Painel Inteligente UNESP
                </span>
            </div>
            <!-- Navegação Desktop (telas >= md) -->
            <nav class="hidden md:flex h-full" id="desktopNavLinks">
                <a id="navLinkResumo" class="h-full flex items-center px-4 gap-1.5 ${isResumo ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary pb-1 font-bold' : 'text-on-surface-variant dark:text-on-surface-variant font-body-md hover:bg-surface-container-high transition-colors'}" href="resumo.html" title="Resumo Operacional Geral">
                    <span class="material-symbols-outlined text-[18px]">dashboard</span>
                    <span>Resumo</span>
                </a>
                <a id="navLinkReservatorios" class="h-full flex items-center px-4 gap-1.5 ${isReservatorios ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary pb-1 font-bold' : 'text-on-surface-variant dark:text-on-surface-variant font-body-md hover:bg-surface-container-high transition-colors'}" href="code.html">
                    <span class="material-symbols-outlined text-[18px]">water_drop</span>
                    <span>Reservatórios</span>
                </a>
                <a id="navLinkGerador" class="h-full flex items-center px-4 gap-1.5 ${isGerador ? 'text-primary dark:text-inverse-primary border-b-2 border-primary dark:border-inverse-primary pb-1 font-bold' : 'text-on-surface-variant dark:text-on-surface-variant font-body-md hover:bg-surface-container-high transition-colors'}" href="gerador.html">
                    <span class="material-symbols-outlined text-[18px]">bolt</span>
                    <span>Gerador</span>
                </a>
            </nav>
        </div>

        <div class="flex items-center gap-2 sm:gap-4 text-on-surface-variant shrink-0">
            <span class="font-data-md text-[13px] sm:text-data-md font-semibold whitespace-nowrap hidden sm:inline-block" id="clockDisplay">14:32:05</span>

            <!-- User Profile Section Dropdown -->
            <div class="relative border-l border-outline-variant pl-2 sm:pl-4">
                <button id="userMenuBtn" class="flex items-center gap-1.5 p-1 rounded hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-colors focus:outline-none cursor-pointer" onclick="toggleUserDropdown(event)" aria-label="Menu do Usuário">
                    <div class="w-8 h-8 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold shadow-sm shrink-0">
                        <span class="material-symbols-outlined text-[20px]">person</span>
                    </div>
                    <span class="material-symbols-outlined text-[16px] text-on-surface-variant">expand_more</span>
                </button>
                <!-- Dropdown Menu -->
                <div id="userDropdown" class="absolute right-0 mt-2 w-64 max-w-[calc(100vw-24px)] bg-surface-container-lowest border border-outline-variant rounded shadow-lg p-3 hidden z-50 animate-in fade-in zoom-in-95 duration-100">
                    <div class="flex items-center gap-3 pb-3 mb-2 border-b border-outline-variant">
                        <div class="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold shrink-0">
                            <span class="material-symbols-outlined text-[22px]">person</span>
                        </div>
                        <div class="flex flex-col min-w-0">
                            <span id="navUserName" class="font-body-md text-[13px] font-bold text-on-surface truncate">Operador</span>
                            <span id="navUserRole" class="font-label-sm text-[11px] text-on-surface-variant truncate">Sessão Ativa</span>
                        </div>
                    </div>
                    <div class="space-y-1 mb-2">
                        <button id="userAlertSettingsBtn" class="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] text-on-surface hover:bg-surface-container-high rounded transition-colors cursor-pointer min-h-[40px]" onclick="openUserAlertSettingsModal()">
                            <span class="material-symbols-outlined text-[20px] text-sky-600">notifications_active</span>
                            <span class="flex-1 text-left font-medium">Meus Alertas & Telegram</span>
                        </button>
                        <button id="adminUserManagerBtn" class="w-full hidden flex items-center gap-2.5 px-3 py-2 text-[13px] text-on-surface hover:bg-surface-container-high rounded transition-colors cursor-pointer min-h-[40px]" onclick="openUserManagerModal()">
                            <span class="material-symbols-outlined text-[20px] text-primary">manage_accounts</span>
                            <span class="flex-1 text-left font-medium">Usuários &amp; Bot</span>
                            <span class="text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded">Admin</span>
                        </button>
                    </div>
                    <div class="border-t border-outline-variant pt-2">
                        <button class="w-full flex items-center gap-2.5 px-3 py-2 text-[12px] font-bold text-error bg-error-container/40 hover:bg-error hover:text-on-error rounded transition-colors cursor-pointer min-h-[40px]" onclick="triggerAction('Sair da Sessão')">
                            <span class="material-symbols-outlined text-[18px]">logout</span>
                            <span>Sair da Sessão</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Barra de Abas Superior Dedicada para Mobile (< md) -->
    <nav id="mobileNavLinks" class="md:hidden grid grid-cols-3 border-t border-outline-variant/70 bg-surface-container-lowest dark:bg-surface h-[44px]">
        <a id="mobileLinkResumo" href="resumo.html" class="flex items-center justify-center gap-1.5 py-1 text-[11px] xs:text-[12px] transition-all border-r border-outline-variant/40 active:bg-surface-container ${isResumo ? 'text-primary font-bold border-b-[3px] border-b-primary bg-primary/5' : 'text-on-surface-variant font-medium hover:bg-surface-container hover:text-on-surface'}">
            <span class="material-symbols-outlined text-[16px] ${isResumo ? 'text-primary' : 'text-on-surface-variant'}">dashboard</span>
            <span>Resumo</span>
        </a>
        <a id="mobileLinkReservatorios" href="code.html" class="flex items-center justify-center gap-1.5 py-1 text-[11px] xs:text-[12px] transition-all border-r border-outline-variant/40 active:bg-surface-container ${isReservatorios ? 'text-primary font-bold border-b-[3px] border-b-primary bg-primary/5' : 'text-on-surface-variant font-medium hover:bg-surface-container hover:text-on-surface'}">
            <span class="material-symbols-outlined text-[16px] ${isReservatorios ? 'text-primary' : 'text-on-surface-variant'}">water_drop</span>
            <span>Reservatórios</span>
        </a>
        <a id="mobileLinkGerador" href="gerador.html" class="flex items-center justify-center gap-1.5 py-1 text-[11px] xs:text-[12px] transition-all active:bg-surface-container ${isGerador ? 'text-primary font-bold border-b-[3px] border-b-primary bg-primary/5' : 'text-on-surface-variant font-medium hover:bg-surface-container hover:text-on-surface'}">
            <span class="material-symbols-outlined text-[16px] ${isGerador ? 'text-primary' : 'text-on-surface-variant'}">bolt</span>
            <span>Gerador</span>
        </a>
    </nav>
</header>
`;

    const placeholder = document.getElementById('topNavBarHeader');
    if (placeholder) {
        placeholder.outerHTML = navBarHTML;
    } else {
        document.body.insertAdjacentHTML('afterbegin', navBarHTML);
    }

    // Ajusta o padding-top do <main> para acomodar a barra em mobile e desktop
    const mainEl = document.querySelector('main');
    if (mainEl) {
        if (mainEl.classList.contains('pt-[64px]')) {
            mainEl.classList.remove('pt-[64px]');
        }
        mainEl.classList.add('pt-[96px]', 'md:pt-[64px]');
    }

    // Aplica os dados do usuário armazenados localmente caso existam
    applyStoredUserData();
}

function getRoleDisplay(role) {
    if (role === 'admin') return { title: 'Administrador', badge: 'Administrador' };
    if (role === 'viewer') return { title: 'Visualizador (Apenas Leitura)', badge: 'Visualizador' };
    if (role === 'operator_pump') return { title: 'Operador de Bombas (CLP)', badge: 'Operador Bomba' };
    if (role === 'operator_generator') return { title: 'Operador do Gerador (USCA)', badge: 'Operador Gerador' };
    return { title: 'Operador Geral', badge: 'Operador Geral' };
}

function enforceRoleNavigation(userRole) {
    if (!userRole) return;
    const currentPath = window.location.pathname.toLowerCase();
    const isGeradorPage = currentPath.endsWith('gerador.html');
    const isCodePage = currentPath.endsWith('code.html');
    const isResumoPage = currentPath.endsWith('resumo.html');

    // 1. Redirecionamento restritivo se tentar acessar página não autorizada
    if (userRole === 'operator_pump') {
        if (isGeradorPage || isResumoPage) {
            window.location.replace('code.html');
            return;
        }
    } else if (userRole === 'operator_generator') {
        if (isCodePage || isResumoPage) {
            window.location.replace('gerador.html');
            return;
        }
    }

    // 2. Ajuste visual dos links da barra de navegação
    const navLinkResumo = document.getElementById('navLinkResumo');
    const navLinkReservatorios = document.getElementById('navLinkReservatorios');
    const navLinkGerador = document.getElementById('navLinkGerador');
    const mobileLinkResumo = document.getElementById('mobileLinkResumo');
    const mobileLinkReservatorios = document.getElementById('mobileLinkReservatorios');
    const mobileLinkGerador = document.getElementById('mobileLinkGerador');
    const mobileNav = document.getElementById('mobileNavLinks');

    if (userRole === 'operator_pump') {
        if (navLinkResumo) navLinkResumo.classList.add('hidden');
        if (navLinkGerador) navLinkGerador.classList.add('hidden');
        if (mobileLinkResumo) mobileLinkResumo.classList.add('hidden');
        if (mobileLinkGerador) mobileLinkGerador.classList.add('hidden');
        if (mobileNav) mobileNav.className = 'md:hidden flex items-center justify-center border-t border-outline-variant/70 bg-surface-container-lowest dark:bg-surface h-[44px]';
    } else if (userRole === 'operator_generator') {
        if (navLinkResumo) navLinkResumo.classList.add('hidden');
        if (navLinkReservatorios) navLinkReservatorios.classList.add('hidden');
        if (mobileLinkResumo) mobileLinkResumo.classList.add('hidden');
        if (mobileLinkReservatorios) mobileLinkReservatorios.classList.add('hidden');
        if (mobileNav) mobileNav.className = 'md:hidden flex items-center justify-center border-t border-outline-variant/70 bg-surface-container-lowest dark:bg-surface h-[44px]';
    }
}

function updateAdminButtonsVisibility(isAdmin) {
    const adminBtn = document.getElementById('adminUserManagerBtn');
    if (adminBtn) {
        if (isAdmin) {
            adminBtn.classList.remove('hidden');
        } else {
            adminBtn.classList.add('hidden');
        }
    }
}

function applyStoredUserData() {
    try {
        const storedUser = localStorage.getItem('loggedUser');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            const nameEl = document.getElementById('navUserName');
            const roleEl = document.getElementById('navUserRole');
            if (nameEl && user.name) nameEl.textContent = user.name;
            if (roleEl) {
                const roleInfo = getRoleDisplay(user.role);
                roleEl.textContent = `${roleInfo.title} (Sessão Ativa)`;
            }
            updateAdminButtonsVisibility(user.role === 'admin');
            enforceRoleNavigation(user.role);
            window.dispatchEvent(new CustomEvent('userSessionReady', { detail: user }));
        }
    } catch (_) {}
}

async function checkSessionAuth() {
    try {
        const res = await fetch('/api/auth/get-session', { credentials: 'include' });
        if (!res.ok) {
            localStorage.removeItem('loggedUser');
            window.location.replace('login.html');
            return;
        }
        const data = await res.json();
        if (!data || !data.session) {
            localStorage.removeItem('loggedUser');
            window.location.replace('login.html');
            return;
        }

        if (data.user) {
            localStorage.setItem('loggedUser', JSON.stringify(data.user));
            const nameEl = document.getElementById('navUserName');
            const roleEl = document.getElementById('navUserRole');
            if (nameEl && data.user.name) nameEl.textContent = data.user.name;
            if (roleEl) {
                const roleInfo = getRoleDisplay(data.user.role);
                roleEl.textContent = `${roleInfo.title} (Sessão Ativa)`;
            }
            updateAdminButtonsVisibility(data.user.role === 'admin');
            enforceRoleNavigation(data.user.role);
            window.dispatchEvent(new CustomEvent('userSessionReady', { detail: data.user }));
        }
    } catch (err) {
        console.warn('Falha na validação de sessão:', err);
        localStorage.removeItem('loggedUser');
        window.location.replace('login.html');
    }
}

function updateClock() {
    const now = new Date();
    const options = { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const timeString = new Intl.DateTimeFormat('pt-BR', options).format(now);
    const clockEl = document.getElementById('clockDisplay');
    if (clockEl) clockEl.textContent = timeString;
}

function toggleUserDropdown(event) {
    if (event) event.stopPropagation();
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) {
        dropdown.classList.toggle('hidden');
    }
}

function triggerAction(actionDetails) {
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) userDropdown.classList.add('hidden');
    if (actionDetails === 'Sair da Sessão') {
        localStorage.removeItem('loggedUser');
        fetch('/api/auth/sign-out', {
            method: 'POST',
            credentials: 'include'
        }).finally(() => {
            window.location.replace('login.html');
        });
        return;
    }
    if (typeof confirmAction === 'function') {
        confirmAction(actionDetails, null, 'menu', '');
    } else {
        showGlobalInfoModal('Ação Solicitada', `A funcionalidade [${actionDetails}] está em preparação ou disponível no painel principal.`);
    }
}

function showGlobalInfoModal(title, message) {
    let modal = document.getElementById('globalInfoModal');
    if (!modal) {
        const modalHTML = `
        <div id="globalInfoModal" class="fixed inset-0 z-[130] flex items-center justify-center bg-black/60 backdrop-blur-sm hidden p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
            <div class="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-2xl max-w-sm w-full p-4 sm:p-5 my-auto text-on-surface">
                <div class="flex items-center gap-3 mb-3">
                    <div class="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-[20px]">info</span>
                    </div>
                    <h3 class="font-headline-sm text-[15px] font-bold text-on-surface leading-tight" id="globalInfoModalTitle">${title}</h3>
                </div>
                <p class="text-[12px] sm:text-[13px] text-on-surface-variant mb-5 leading-relaxed" id="globalInfoModalMsg">${message}</p>
                <div class="flex justify-end">
                    <button onclick="document.getElementById('globalInfoModal').classList.add('hidden')" class="w-full xs:w-auto px-4 py-2 bg-primary text-on-primary font-bold text-[12px] rounded hover:bg-primary/90 transition-all cursor-pointer text-center">
                        Entendido
                    </button>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        modal = document.getElementById('globalInfoModal');
    } else {
        const titleEl = document.getElementById('globalInfoModalTitle');
        const msgEl = document.getElementById('globalInfoModalMsg');
        if (titleEl) titleEl.textContent = title;
        if (msgEl) msgEl.textContent = message;
    }
    if (modal) modal.classList.remove('hidden');
}

document.addEventListener('click', (event) => {
    const dropdown = document.getElementById('userDropdown');
    const btn = document.getElementById('userMenuBtn');
    if (dropdown && !dropdown.classList.contains('hidden')) {
        if (!dropdown.contains(event.target) && !btn.contains(event.target)) {
            dropdown.classList.add('hidden');
        }
    }
});

// Executa verificação inicial de autenticação imediatamente
checkSessionAuth();

window.addEventListener('DOMContentLoaded', () => {
    updateClock();
    setInterval(updateClock, 1000);
});

// ==============================================================================
// MODAL DE GESTÃO DE USUÁRIOS E OPERADORES (APENAS ADMINISTRADORES)
// ==============================================================================
function ensureUserManagerModal() {
    if (document.getElementById('userManagerModal')) return;

    const modalHTML = `
    <div id="userManagerModal" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] hidden flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        <div class="bg-surface dark:bg-surface-container-low border border-outline-variant rounded-2xl shadow-2xl w-full max-w-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <!-- Cabeçalho -->
            <div class="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-low shrink-0">
                <div class="flex items-center gap-2.5 min-w-0">
                    <span class="material-symbols-outlined text-primary text-[22px] sm:text-[24px] shrink-0">admin_panel_settings</span>
                    <div class="min-w-0">
                        <h3 class="font-headline-sm text-[15px] sm:text-[16px] font-bold text-on-surface leading-tight">Painel de Administração</h3>
                        <p class="font-body-sm text-[11px] sm:text-[12px] text-on-surface-variant">Gestão de operadores, credenciais e integrações</p>
                    </div>
                </div>
                <button onclick="closeUserManagerModal()" class="w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer shrink-0" title="Fechar">
                    <span class="material-symbols-outlined text-[20px]">close</span>
                </button>
            </div>

            <!-- Feedback Alertas -->
            <div id="userModalAlert" class="hidden px-4 sm:px-5 py-2.5 text-[12px] sm:text-[13px] font-medium border-b"></div>

            <!-- Abas do Modal de Administração -->
            <div class="flex items-center gap-1 px-4 sm:px-5 pt-3 border-b border-outline-variant/60 bg-surface-container-low/50 shrink-0">
                <button type="button" id="tabAdminUsers" onclick="switchAdminTab('users')" class="px-3.5 py-2 text-[12px] sm:text-[13px] font-bold border-b-2 border-primary text-primary flex items-center gap-1.5 transition-all cursor-pointer">
                    <span class="material-symbols-outlined text-[17px]">group</span>
                    <span>Usuários &amp; Operadores</span>
                </button>
                <button type="button" id="tabAdminTelegram" onclick="switchAdminTab('telegram')" class="px-3.5 py-2 text-[12px] sm:text-[13px] font-bold border-b-2 border-transparent text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 transition-all cursor-pointer">
                    <svg class="w-4 h-4 text-[#229ED9]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.37.74-.56 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06-.01.19-.03.28z"/>
                    </svg>
                    <span>Bot do Telegram</span>
                </button>
            </div>

            <!-- Corpo com Abas/Conteúdo -->
            <div class="p-3.5 sm:p-5 overflow-y-auto space-y-4 sm:space-y-6 flex-1">
                <!-- Painel da Aba 1: Usuários -->
                <div id="panelAdminUsers" class="space-y-4 sm:space-y-6">
                <!-- Seção Formulário de Cadastro -->
                <div class="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-3 sm:p-4 shadow-xs">
                    <h4 class="font-label-lg text-[12px] sm:text-[13px] font-bold text-primary mb-3 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-[18px]">person_add</span>
                        Cadastrar Novo Operador / Administrador
                    </h4>
                    <form id="newUserForm" onsubmit="handleCreateUserSubmit(event)" class="space-y-3">
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                            <div>
                                <label class="block text-[11px] font-bold text-on-surface-variant mb-1">Nome Completo</label>
                                <input type="text" id="newUserName" required placeholder="Ex: Carlos Silva" class="w-full px-3 py-2 text-[13px] bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary">
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-on-surface-variant mb-1">Apelido / Usuário (Nickname)</label>
                                <input type="text" id="newUserUsername" required pattern="[a-zA-Z0-9_.]+" minlength="3" maxlength="30" placeholder="Ex: carlos_silva" class="w-full px-3 py-2 text-[13px] bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary">
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-on-surface-variant mb-1">E-mail (Opcional)</label>
                                <input type="email" id="newUserEmail" placeholder="Opcional" class="w-full px-3 py-2 text-[13px] bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary">
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                            <div>
                                <label class="block text-[11px] font-bold text-on-surface-variant mb-1">Senha Inicial (mínimo 8 caracteres: maiúscula, minúscula e número)</label>
                                <input type="password" id="newUserPassword" required minlength="8" pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}" title="A senha deve ter no mínimo 8 caracteres, com pelo menos uma maiúscula, uma minúscula e um número." placeholder="••••••••" class="w-full px-3 py-2 text-[13px] bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary">
                            </div>
                            <div>
                                <label class="block text-[11px] font-bold text-on-surface-variant mb-1">Nível de Acesso (Perfil)</label>
                                <select id="newUserRole" class="w-full px-3 py-2 text-[13px] bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary cursor-pointer">
                                    <option value="operator">Operador Geral (Permissão em Ambos: Bombas e Gerador)</option>
                                    <option value="operator_pump">Operador de Bombas (Permissão Apenas para Bombas / CLP)</option>
                                    <option value="operator_generator">Operador de Gerador (Permissão Apenas para Gerador / USCA)</option>
                                    <option value="viewer">Visualizador (Apenas Leitura - Sem Comandos/Parâmetros)</option>
                                    <option value="admin">Administrador (Acesso Total + Gestão de Usuários)</option>
                                </select>
                            </div>
                        </div>
                        <div class="flex justify-end pt-1">
                            <button type="submit" id="btnSubmitUser" class="w-full xs:w-auto px-4 py-2 bg-primary text-on-primary font-bold text-[13px] rounded-lg shadow hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 cursor-pointer text-center">
                                <span class="material-symbols-outlined text-[18px]">add_circle</span>
                                Salvar e Criar Conta
                            </button>
                        </div>
                    </form>
                </div>

                <!-- Seção Lista de Usuários -->
                <div>
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <h4 class="font-label-lg text-[12px] sm:text-[13px] font-bold text-on-surface flex items-center gap-1.5">
                            <span class="material-symbols-outlined text-[18px] text-on-surface-variant">group</span>
                            Usuários Cadastrados no Sistema
                        </h4>
                        <div class="flex items-center gap-3">
                            <button type="button" onclick="loadUserList()" class="text-[11px] sm:text-[12px] text-primary hover:underline flex items-center gap-1 cursor-pointer font-medium">
                                <span class="material-symbols-outlined text-[14px]">refresh</span>
                                Atualizar
                            </button>
                        </div>
                    </div>

                    <!-- Barra de Ações em Lote (Bulk Actions Bar) -->
                    <div id="bulkActionsToolbar" class="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-surface-container-high/60 border border-b-0 border-outline-variant/60 rounded-t-xl text-[11px] sm:text-[12px]">
                        <label class="flex items-center gap-2 cursor-pointer select-none font-medium text-on-surface shrink-0">
                            <input type="checkbox" id="selectAllUsersCheckbox" onchange="toggleSelectAllUsers(this.checked)" class="w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer accent-primary">
                            <span>Selecionar todos</span>
                        </label>
                        <div class="flex items-center gap-2 shrink-0">
                            <span id="bulkSelectionCount" class="text-on-surface-variant font-medium hidden">0 selecionado(s)</span>
                            <button type="button" id="btnBulkDeleteUsers" onclick="handleBulkDeleteUsers()" disabled class="px-2.5 py-1 text-[11px] sm:text-[12px] font-bold text-error bg-error-container/30 hover:bg-error hover:text-on-error disabled:opacity-40 disabled:hover:bg-error-container/30 disabled:hover:text-error rounded transition-colors flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed shrink-0 min-h-[30px]">
                                <span class="material-symbols-outlined text-[15px]">delete_sweep</span>
                                <span class="hidden xs:inline">Excluir Selecionados</span>
                                <span class="xs:hidden">Excluir</span>
                            </button>
                        </div>
                    </div>

                    <div id="usersListContainer" class="divide-y divide-outline-variant border border-outline-variant/60 rounded-b-xl overflow-hidden bg-surface-container-lowest">
                        <div class="p-4 text-center text-on-surface-variant text-[13px]">Carregando usuários...</div>
                    </div>
                </div>
                </div>

                <!-- Painel da Aba 2: Configuração Geral do Bot do Telegram -->
                <div id="panelAdminTelegram" class="hidden space-y-4">
                    <div class="bg-surface-container-lowest border border-outline-variant/60 rounded-xl p-4 shadow-xs space-y-4">
                        <div class="flex items-start justify-between gap-3 pb-3 border-b border-outline-variant/50">
                            <div>
                                <h4 class="font-bold text-on-surface text-[14px] flex items-center gap-2">
                                    <svg class="w-5 h-5 text-[#229ED9]" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.37.74-.56 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06-.01.19-.03.28z"/>
                                    </svg>
                                    Token Geral do Bot Telegram
                                </h4>
                                <p class="text-[11px] sm:text-[12px] text-on-surface-variant mt-0.5">
                                    Gerencie o token mestre obtido com o <b>@BotFather</b>. Ao salvar, o sistema valida a conexão com a API do Telegram e reinicia o serviço automaticamente.
                                </p>
                            </div>
                            <span id="adminTgBotBadge" class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-outline-variant/30 text-on-surface-variant shrink-0">Verificando...</span>
                        </div>

                        <!-- Card de Status do Bot Atual -->
                        <div id="adminTgBotInfoCard" class="p-3 rounded-lg bg-surface border border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px]">
                            <div class="space-y-1">
                                <div class="flex items-center gap-2">
                                    <span class="text-on-surface-variant font-medium">Nome do Bot:</span>
                                    <span id="adminTgBotName" class="font-bold text-on-surface">--</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <span class="text-on-surface-variant font-medium">Usuário:</span>
                                    <span id="adminTgBotUsername" class="font-bold text-[#229ED9]">--</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <span class="text-on-surface-variant font-medium">Origem do Token:</span>
                                    <span id="adminTgBotSource" class="font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant">--</span>
                                </div>
                            </div>
                            <div class="flex items-center gap-2">
                                <button type="button" onclick="testAdminTelegramBot()" id="btnTestAdminTgBot" class="px-3 py-1.5 text-[11px] font-bold rounded-lg border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-on-primary transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-95">
                                    <span class="material-symbols-outlined text-[15px]">send</span>
                                    <span>Testar Envio</span>
                                </button>
                            </div>
                        </div>

                        <!-- Formulário de Atualização do Token -->
                        <div class="space-y-3 pt-1">
                            <div>
                                <label class="block text-[11px] font-bold text-on-surface-variant mb-1">
                                    Novo Token do Bot (ou substitua o existente)
                                </label>
                                <div class="relative flex items-center">
                                    <input type="password" id="adminTgBotTokenInput" placeholder="Ex: 123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ..." class="w-full px-3 py-2 pr-10 text-[13px] font-mono bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary">
                                    <button type="button" onclick="toggleAdminTgTokenVisibility()" class="absolute right-2 p-1 text-on-surface-variant hover:text-on-surface cursor-pointer" title="Visualizar/Ocultar Token">
                                        <span id="adminTgTokenEyeIcon" class="material-symbols-outlined text-[18px]">visibility</span>
                                    </button>
                                </div>
                                <p class="text-[10px] text-on-surface-variant mt-1">
                                    Token mascarado atual: <span id="adminTgMaskedToken" class="font-mono font-bold text-on-surface">--</span>
                                </p>
                            </div>

                            <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                                <button type="button" onclick="removeAdminTelegramBotToken()" id="btnRemoveAdminTgToken" class="px-3 py-1.5 text-[11px] font-bold text-error border border-error/30 hover:bg-error-container/20 rounded-lg transition-colors cursor-pointer flex items-center gap-1">
                                    <span class="material-symbols-outlined text-[15px]">delete</span>
                                    <span>Remover Token do Banco</span>
                                </button>
                                <button type="button" onclick="saveAdminTelegramBotToken()" id="btnSaveAdminTgToken" class="px-4 py-2 bg-primary text-on-primary font-bold text-[12px] sm:text-[13px] rounded-lg shadow hover:opacity-95 transition-opacity flex items-center justify-center gap-1.5 cursor-pointer">
                                    <span class="material-symbols-outlined text-[16px]">save</span>
                                    <span>Validar e Salvar Token</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Rodapé -->
            <div class="px-4 sm:px-5 py-3 border-t border-outline-variant bg-surface-container-low flex justify-end shrink-0">
                <button onclick="closeUserManagerModal()" class="w-full xs:w-auto px-4 py-1.5 text-[13px] font-bold text-on-surface hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer text-center">
                    Fechar
                </button>
            </div>
        </div>
    </div>

    <!-- Modal de Confirmação em HTML para Exclusão de Usuário (Individual ou Lote) -->
    <div id="userConfirmDeleteModal" onclick="if(event.target === this) closeUserConfirmDeleteModal()" class="fixed inset-0 bg-black/70 backdrop-blur-sm z-[110] hidden flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
        <div class="bg-surface dark:bg-surface-container-low border border-outline-variant rounded-2xl shadow-2xl max-w-md w-full my-auto overflow-hidden transition-all">
            <!-- Cabeçalho com Ícone de Atenção -->
            <div class="p-4 sm:p-5 pb-2.5 sm:pb-3 flex items-start gap-3 sm:gap-4">
                <div class="w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-error-container text-error flex items-center justify-center shrink-0">
                    <span id="confirmDeleteIcon" class="material-symbols-outlined text-[22px] sm:text-[24px]">person_remove</span>
                </div>
                <div class="flex-1 min-w-0">
                    <h3 id="confirmDeleteTitle" class="font-headline-sm text-[15px] sm:text-[16px] font-bold text-on-surface leading-tight">Confirmar Remoção de Usuário</h3>
                    <p class="font-body-sm text-[11px] sm:text-[12px] text-on-surface-variant mt-1 leading-relaxed">
                        Esta ação é <span class="text-error font-semibold">irreversível</span>. O acesso do(s) usuário(s) será revogado e todas as sessões ativas serão encerradas imediatamente.
                    </p>
                </div>
            </div>

            <!-- Card com os dados do usuário ou resumo do lote -->
            <div class="px-4 sm:px-5 py-2">
                <div id="confirmDeleteDetails" class="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-3 flex items-center gap-3">
                    <div class="w-9 h-9 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-bold text-sm shrink-0">
                        <span id="confirmDeleteDetailIcon" class="material-symbols-outlined text-[20px]">account_circle</span>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div id="confirmDeleteUserName" class="text-[13px] font-bold text-on-surface truncate">Nome do Usuário</div>
                        <div id="confirmDeleteUserEmail" class="text-[11px] text-on-surface-variant truncate font-mono">email@exemplo.com</div>
                    </div>
                </div>
            </div>

            <!-- Rodapé com Ações -->
            <div class="px-4 sm:px-5 py-3 sm:py-3.5 mt-2 bg-surface-container-low border-t border-outline-variant flex flex-col-reverse xs:flex-row items-stretch xs:items-center justify-end gap-2 xs:gap-2.5">
                <button type="button" onclick="closeUserConfirmDeleteModal()" class="w-full xs:w-auto px-4 py-2 text-[13px] font-bold text-on-surface hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer text-center">
                    Cancelar
                </button>
                <button type="button" id="btnConfirmDeleteUser" onclick="executeUserDeletion()" class="w-full xs:w-auto px-4 py-2 text-[13px] font-bold bg-error text-on-error hover:bg-red-700 rounded-lg shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-center">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                    <span id="btnConfirmDeleteLabel">Remover Acesso</span>
                </button>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openUserManagerModal() {
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) userDropdown.classList.add('hidden');

    ensureUserManagerModal();
    const modal = document.getElementById('userManagerModal');
    if (modal) {
        modal.classList.remove('hidden');
        switchAdminTab('users');
        loadUserList();
    }
}

function switchAdminTab(tab) {
    const tabUsers = document.getElementById('tabAdminUsers');
    const tabTg = document.getElementById('tabAdminTelegram');
    const panelUsers = document.getElementById('panelAdminUsers');
    const panelTg = document.getElementById('panelAdminTelegram');

    if (tab === 'telegram') {
        if (tabTg) {
            tabTg.className = 'px-3.5 py-2 text-[12px] sm:text-[13px] font-bold border-b-2 border-primary text-primary flex items-center gap-1.5 transition-all cursor-pointer';
        }
        if (tabUsers) {
            tabUsers.className = 'px-3.5 py-2 text-[12px] sm:text-[13px] font-bold border-b-2 border-transparent text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 transition-all cursor-pointer';
        }
        if (panelUsers) panelUsers.classList.add('hidden');
        if (panelTg) panelTg.classList.remove('hidden');
        loadAdminTelegramStatus();
    } else {
        if (tabUsers) {
            tabUsers.className = 'px-3.5 py-2 text-[12px] sm:text-[13px] font-bold border-b-2 border-primary text-primary flex items-center gap-1.5 transition-all cursor-pointer';
        }
        if (tabTg) {
            tabTg.className = 'px-3.5 py-2 text-[12px] sm:text-[13px] font-bold border-b-2 border-transparent text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 transition-all cursor-pointer';
        }
        if (panelUsers) panelUsers.classList.remove('hidden');
        if (panelTg) panelTg.classList.add('hidden');
    }
}
window.switchAdminTab = switchAdminTab;

async function loadAdminTelegramStatus() {
    const badge = document.getElementById('adminTgBotBadge');
    const nameEl = document.getElementById('adminTgBotName');
    const usernameEl = document.getElementById('adminTgBotUsername');
    const sourceEl = document.getElementById('adminTgBotSource');
    const maskedEl = document.getElementById('adminTgMaskedToken');

    if (badge) {
        badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-outline-variant/30 text-on-surface-variant';
        badge.textContent = 'Carregando...';
    }

    try {
        const res = await fetch('/api/v1/notifications/telegram/status', { credentials: 'include' });
        const data = await res.json();

        if (res.ok && data.success) {
            const isConfigured = Boolean(data.configured && data.hasTokenConfigured);
            if (badge) {
                if (isConfigured) {
                    badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400';
                    badge.textContent = data.pollingActive ? 'Ativo & Conectado' : 'Configurado (Polling Pausado)';
                } else {
                    badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400';
                    badge.textContent = 'Sem Token Configurado';
                }
            }

            if (nameEl) nameEl.textContent = data.botFirstName || (isConfigured ? 'Bot Telegram' : 'Não Identificado');
            if (usernameEl) {
                usernameEl.textContent = data.botUsername ? `@${data.botUsername}` : (isConfigured ? '@--' : 'Nenhum');
            }
            if (sourceEl) {
                if (data.tokenSource === 'database') {
                    sourceEl.textContent = 'Banco de Dados (SQLite)';
                    sourceEl.className = 'font-mono text-[11px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold';
                } else if (data.tokenSource === 'env') {
                    sourceEl.textContent = 'Arquivo de Configuração (.env)';
                    sourceEl.className = 'font-mono text-[11px] px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-700 dark:text-sky-300 font-bold';
                } else {
                    sourceEl.textContent = 'Nenhuma';
                    sourceEl.className = 'font-mono text-[11px] px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant';
                }
            }
            if (maskedEl) {
                maskedEl.textContent = data.tokenMasked || 'Nenhum token configurado';
            }
        } else {
            if (badge) {
                badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-error/10 text-error';
                badge.textContent = 'Erro ao consultar';
            }
        }
    } catch (err) {
        if (badge) {
            badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-error/10 text-error';
            badge.textContent = 'Falha de Conexão';
        }
    }
}
window.loadAdminTelegramStatus = loadAdminTelegramStatus;

function toggleAdminTgTokenVisibility() {
    const input = document.getElementById('adminTgBotTokenInput');
    const icon = document.getElementById('adminTgTokenEyeIcon');
    if (!input || !icon) return;

    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
    } else {
        input.type = 'password';
        icon.textContent = 'visibility';
    }
}
window.toggleAdminTgTokenVisibility = toggleAdminTgTokenVisibility;

async function saveAdminTelegramBotToken() {
    const input = document.getElementById('adminTgBotTokenInput');
    const saveBtn = document.getElementById('btnSaveAdminTgToken');
    if (!input) return;

    // Remove qualquer espaço acidental ou quebras de linha inseridas na cópia
    const token = input.value.trim().replace(/\s+/g, '');
    if (!token) {
        showUserModalAlert('Digite um token de bot válido antes de salvar.', true);
        input.focus();
        return;
    }

    if (saveBtn) {
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<span class="material-symbols-outlined text-[16px] animate-spin">progress_activity</span> Validando no Telegram...';
    }

    try {
        const res = await fetch('/api/v1/notifications/telegram/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ token }),
        });
        const data = await res.json();

        if (res.ok && data.success) {
            showUserModalAlert('✔ Token do Bot validado e ativado com sucesso!', false);
            input.value = '';
            await loadAdminTelegramStatus();
        } else {
            showUserModalAlert(`Erro ao validar token: ${data.error || 'Token inválido ou rejeitado pelo Telegram'}`, true);
        }
    } catch (err) {
        showUserModalAlert(`Falha de rede ao salvar token: ${err.message}`, true);
    } finally {
        if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.innerHTML = '<span class="material-symbols-outlined text-[16px]">save</span> <span>Validar e Salvar Token</span>';
        }
    }
}
window.saveAdminTelegramBotToken = saveAdminTelegramBotToken;

async function removeAdminTelegramBotToken() {
    if (!confirm('Deseja realmente remover o token customizado do banco de dados? O sistema voltará a usar o token do .env (se existir).')) {
        return;
    }

    const removeBtn = document.getElementById('btnRemoveAdminTgToken');
    if (removeBtn) removeBtn.disabled = true;

    try {
        const res = await fetch('/api/v1/notifications/telegram/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ token: null }),
        });
        const data = await res.json();

        if (res.ok && data.success) {
            showUserModalAlert('✔ Token customizado removido. Configurações restauradas.', false);
            const input = document.getElementById('adminTgBotTokenInput');
            if (input) input.value = '';
            await loadAdminTelegramStatus();
        } else {
            showUserModalAlert(data.error || 'Erro ao remover token.', true);
        }
    } catch (err) {
        showUserModalAlert('Falha de rede ao remover token.', true);
    } finally {
        if (removeBtn) removeBtn.disabled = false;
    }
}
window.removeAdminTelegramBotToken = removeAdminTelegramBotToken;

async function testAdminTelegramBot() {
    const btn = document.getElementById('btnTestAdminTgBot');
    if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span class="material-symbols-outlined text-[15px] animate-spin">progress_activity</span> Testando...';
    }

    try {
        const res = await fetch('/api/v1/notifications/telegram/test', {
            method: 'POST',
            credentials: 'include',
        });
        const data = await res.json();

        if (res.ok && data.success) {
            const botUser = data.bot?.username ? `@${data.bot.username}` : 'Bot';
            showUserModalAlert(`✔ Teste concluído com sucesso para ${botUser}! Entregue a ${data.sent || 0} chat(s).`, false);
        } else {
            showUserModalAlert(`Falha no teste: ${data.error || 'Não foi possível validar o bot'}`, true);
        }
    } catch (err) {
        showUserModalAlert(`Falha de rede ao testar Telegram: ${err.message}`, true);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerHTML = '<span class="material-symbols-outlined text-[15px]">send</span> <span>Testar Envio</span>';
        }
    }
}
window.testAdminTelegramBot = testAdminTelegramBot;

function closeUserManagerModal() {
    const modal = document.getElementById('userManagerModal');
    if (modal) modal.classList.add('hidden');
    closeUserConfirmDeleteModal();
}

function showUserModalAlert(message, isError = false) {
    const alertEl = document.getElementById('userModalAlert');
    if (!alertEl) return;
    alertEl.textContent = message;
    alertEl.className = isError
        ? 'px-5 py-2.5 text-[13px] font-bold bg-error-container text-on-error-container border-b border-error/20'
        : 'px-5 py-2.5 text-[13px] font-bold bg-green-500/10 text-green-600 dark:text-green-400 border-b border-green-500/20';
    alertEl.classList.remove('hidden');
    setTimeout(() => {
        alertEl.classList.add('hidden');
    }, 5000);
}

let selectedUserIds = new Set();

function updateBulkToolbarState(totalEligibleUsers) {
    const selectAllCheckbox = document.getElementById('selectAllUsersCheckbox');
    const bulkCountEl = document.getElementById('bulkSelectionCount');
    const bulkDeleteBtn = document.getElementById('btnBulkDeleteUsers');

    const count = selectedUserIds.size;

    if (bulkCountEl) {
        if (count > 0) {
            bulkCountEl.textContent = `${count} selecionado${count > 1 ? 's' : ''}`;
            bulkCountEl.classList.remove('hidden');
        } else {
            bulkCountEl.classList.add('hidden');
        }
    }

    if (bulkDeleteBtn) {
        bulkDeleteBtn.disabled = count === 0;
    }

    if (selectAllCheckbox) {
        if (totalEligibleUsers === 0) {
            selectAllCheckbox.checked = false;
            selectAllCheckbox.indeterminate = false;
            selectAllCheckbox.disabled = true;
        } else {
            selectAllCheckbox.disabled = false;
            if (count === 0) {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = false;
            } else if (count === totalEligibleUsers) {
                selectAllCheckbox.checked = true;
                selectAllCheckbox.indeterminate = false;
            } else {
                selectAllCheckbox.checked = false;
                selectAllCheckbox.indeterminate = true;
            }
        }
    }
}

function handleUserCheckboxChange(userId, isChecked) {
    if (isChecked) {
        selectedUserIds.add(userId);
    } else {
        selectedUserIds.delete(userId);
    }
    const eligibleCheckboxes = document.querySelectorAll('.user-select-checkbox:not(:disabled)');
    updateBulkToolbarState(eligibleCheckboxes.length);
}

function toggleSelectAllUsers(isChecked) {
    const checkboxes = document.querySelectorAll('.user-select-checkbox:not(:disabled)');
    checkboxes.forEach(cb => {
        cb.checked = isChecked;
        if (isChecked) {
            selectedUserIds.add(cb.value);
        } else {
            selectedUserIds.delete(cb.value);
        }
    });
    updateBulkToolbarState(checkboxes.length);
}

async function loadUserList() {
    const container = document.getElementById('usersListContainer');
    if (!container) return;

    selectedUserIds.clear();
    updateBulkToolbarState(0);

    try {
        const res = await fetch('/api/v1/users', { credentials: 'include' });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            container.innerHTML = `<div class="p-4 text-center text-error text-[13px] font-medium">${errData.message || 'Sem permissão para listar usuários.'}</div>`;
            return;
        }

        const data = await res.json();
        const users = data.users || [];

        if (users.length === 0) {
            container.innerHTML = '<div class="p-4 text-center text-on-surface-variant text-[13px]">Nenhum usuário cadastrado.</div>';
            return;
        }

        let storedUserId = '';
        try {
            const stored = JSON.parse(localStorage.getItem('loggedUser') || '{}');
            storedUserId = stored.id || '';
        } catch (_) {}

        let eligibleCount = 0;

        container.innerHTML = users.map(u => {
            const isAdmin = u.role === 'admin';
            const isViewer = u.role === 'viewer';
            const isSelf = u.id === storedUserId;
            if (!isSelf) eligibleCount++;

            const dateStr = u.createdAt ? new Date(u.createdAt).toLocaleDateString('pt-BR') : '';

            let iconName = 'person';
            let roleBadgeClass = 'bg-surface-container-highest text-on-surface-variant';
            let roleBadgeLabel = 'Operador Geral';
            let avatarBg = 'bg-surface-container-highest text-on-surface-variant';

            if (isAdmin) {
                iconName = 'admin_panel_settings';
                roleBadgeClass = 'bg-primary/10 text-primary';
                roleBadgeLabel = 'Administrador';
                avatarBg = 'bg-primary text-on-primary';
            } else if (isViewer) {
                iconName = 'visibility';
                roleBadgeClass = 'bg-sky-100 text-sky-800 border border-sky-300 dark:bg-sky-900/40 dark:text-sky-300';
                roleBadgeLabel = 'Visualizador';
                avatarBg = 'bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300';
            } else if (u.role === 'operator_pump') {
                iconName = 'water_drop';
                roleBadgeClass = 'bg-teal-100 text-teal-800 border border-teal-300 dark:bg-teal-900/40 dark:text-teal-300';
                roleBadgeLabel = 'Operador Bomba';
                avatarBg = 'bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300';
            } else if (u.role === 'operator_generator') {
                iconName = 'bolt';
                roleBadgeClass = 'bg-amber-100 text-amber-800 border border-amber-300 dark:bg-amber-900/40 dark:text-amber-300';
                roleBadgeLabel = 'Operador Gerador';
                avatarBg = 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300';
            }

            const userNick = u.username ? `@${u.username}` : (u.email ? `@${u.email.split('@')[0]}` : '@operador');
            const safeName = (u.name || 'Sem Nome').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const safeIdentifier = userNick.replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const userSubtext = u.email && !u.email.endsWith('@usca.local') ? `${u.email} • ` : '';

            return `
            <div class="p-2.5 sm:p-3.5 flex items-center justify-between gap-2.5 sm:gap-3 hover:bg-surface-container-high/40 transition-colors">
                <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <input type="checkbox"
                        value="${u.id}"
                        ${isSelf ? 'disabled title="Você não pode excluir sua própria conta"' : `onchange="handleUserCheckboxChange('${u.id}', this.checked)"`}
                        class="user-select-checkbox w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer accent-primary shrink-0 disabled:opacity-30 disabled:cursor-not-allowed">
                    <div class="w-8 h-8 rounded-full ${avatarBg} flex items-center justify-center shrink-0 font-bold">
                        <span class="material-symbols-outlined text-[18px]">${iconName}</span>
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                            <span class="font-body-md text-[13px] font-bold text-on-surface truncate max-w-[130px] xs:max-w-none">${u.name || 'Sem Nome'}</span>
                            <span class="font-mono text-[11px] text-primary font-bold">${userNick}</span>
                            <span class="text-[9.5px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded ${roleBadgeClass}">
                                ${roleBadgeLabel}
                            </span>
                            ${isSelf ? '<span class="text-[9.5px] sm:text-[10px] bg-secondary-container text-on-secondary-container px-1 py-0.2 rounded font-semibold">Você</span>' : ''}
                        </div>
                        <div class="text-[10px] sm:text-[11px] text-on-surface-variant truncate mt-0.5">${userSubtext}${dateStr ? 'Criado em ' + dateStr : ''}</div>
                    </div>
                </div>
                ${!isSelf ? `
                <button onclick="handleDeleteUser('${u.id}', '${safeIdentifier}', '${safeName}')" title="Excluir Usuário" class="min-w-[34px] min-h-[34px] flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/20 rounded-lg transition-colors shrink-0 cursor-pointer" aria-label="Excluir Usuário">
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                </button>
                ` : '<div class="w-8"></div>'}
            </div>
            `;
        }).join('');

        updateBulkToolbarState(eligibleCount);
    } catch (err) {
        container.innerHTML = '<div class="p-4 text-center text-error text-[13px]">Falha na comunicação com o servidor.</div>';
    }
}

async function handleCreateUserSubmit(event) {
    event.preventDefault();
    const btn = document.getElementById('btnSubmitUser');
    const name = document.getElementById('newUserName').value.trim();
    const usernameInput = document.getElementById('newUserUsername');
    const username = usernameInput ? usernameInput.value.trim().toLowerCase() : '';
    const email = document.getElementById('newUserEmail').value.trim();
    const password = document.getElementById('newUserPassword').value;
    const role = document.getElementById('newUserRole').value;

    if (!name || !username || !password) return;

    btn.disabled = true;
    btn.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin">sync</span> Salvando...';

    try {
        const res = await fetch('/api/v1/users', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ name, username, email: email ? email : undefined, password, role }),
        });

        const data = await res.json();
        if (!res.ok) {
            showUserModalAlert(data.message || 'Erro ao cadastrar usuário.', true);
            return;
        }

        showUserModalAlert(`Usuário '@${username}' cadastrado com sucesso!`, false);
        document.getElementById('newUserForm').reset();
        loadUserList();
    } catch (err) {
        showUserModalAlert('Falha de rede ao tentar cadastrar usuário.', true);
    } finally {
        btn.disabled = false;
        btn.innerHTML = '<span class="material-symbols-outlined text-[18px]">add_circle</span> Salvar e Criar Conta';
    }
}

let pendingUserDeletion = null; // { type: 'single', userId, userEmail, userName } ou { type: 'bulk', userIds: [] }

function handleDeleteUser(userId, userEmail, userName = '') {
    pendingUserDeletion = { type: 'single', userId, userEmail, userName };

    const modal = document.getElementById('userConfirmDeleteModal');
    const titleEl = document.getElementById('confirmDeleteTitle');
    const iconEl = document.getElementById('confirmDeleteIcon');
    const detailIconEl = document.getElementById('confirmDeleteDetailIcon');
    const nameEl = document.getElementById('confirmDeleteUserName');
    const emailEl = document.getElementById('confirmDeleteUserEmail');
    const btnConfirm = document.getElementById('btnConfirmDeleteUser');
    const btnConfirmLabel = document.getElementById('btnConfirmDeleteLabel');

    if (titleEl) titleEl.textContent = 'Confirmar Remoção de Usuário';
    if (iconEl) iconEl.textContent = 'person_remove';
    if (detailIconEl) detailIconEl.textContent = 'account_circle';
    if (nameEl) nameEl.textContent = userName || 'Usuário';
    if (emailEl) emailEl.textContent = userEmail;

    if (btnConfirm) {
        btnConfirm.disabled = false;
    }
    if (btnConfirmLabel) {
        btnConfirmLabel.textContent = 'Remover Acesso';
    }

    if (modal) {
        modal.classList.remove('hidden');
    }
}

function handleBulkDeleteUsers() {
    const ids = Array.from(selectedUserIds);
    if (ids.length === 0) return;

    pendingUserDeletion = { type: 'bulk', userIds: ids };

    const modal = document.getElementById('userConfirmDeleteModal');
    const titleEl = document.getElementById('confirmDeleteTitle');
    const iconEl = document.getElementById('confirmDeleteIcon');
    const detailIconEl = document.getElementById('confirmDeleteDetailIcon');
    const nameEl = document.getElementById('confirmDeleteUserName');
    const emailEl = document.getElementById('confirmDeleteUserEmail');
    const btnConfirm = document.getElementById('btnConfirmDeleteUser');
    const btnConfirmLabel = document.getElementById('btnConfirmDeleteLabel');

    if (titleEl) titleEl.textContent = `Confirmar Exclusão de ${ids.length} Usuário(s)`;
    if (iconEl) iconEl.textContent = 'delete_sweep';
    if (detailIconEl) detailIconEl.textContent = 'group_remove';
    if (nameEl) nameEl.textContent = `${ids.length} conta(s) selecionada(s)`;
    if (emailEl) emailEl.textContent = 'Todas as contas selecionadas serão removidas em definitivo.';

    if (btnConfirm) {
        btnConfirm.disabled = false;
    }
    if (btnConfirmLabel) {
        btnConfirmLabel.textContent = `Excluir ${ids.length} Usuário(s)`;
    }

    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeUserConfirmDeleteModal() {
    const modal = document.getElementById('userConfirmDeleteModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    pendingUserDeletion = null;
}

async function executeUserDeletion() {
    if (!pendingUserDeletion) return;

    const btnConfirm = document.getElementById('btnConfirmDeleteUser');
    const btnConfirmLabel = document.getElementById('btnConfirmDeleteLabel');

    if (btnConfirm) {
        btnConfirm.disabled = true;
    }
    if (btnConfirmLabel) {
        btnConfirmLabel.textContent = 'Removendo...';
    }

    try {
        if (pendingUserDeletion.type === 'bulk') {
            const { userIds } = pendingUserDeletion;
            const res = await fetch('/api/v1/users/bulk-delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ userIds }),
            });

            const data = await res.json();
            closeUserConfirmDeleteModal();

            if (!res.ok) {
                showUserModalAlert(data.message || 'Erro ao excluir usuários em lote.', true);
                return;
            }

            showUserModalAlert(data.message || `${data.deletedCount || userIds.length} usuário(s) removido(s) com sucesso!`, false);
            selectedUserIds.clear();
            loadUserList();
        } else {
            const { userId, userEmail } = pendingUserDeletion;
            const res = await fetch(`/api/v1/users/${userId}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            const data = await res.json();
            closeUserConfirmDeleteModal();

            if (!res.ok) {
                showUserModalAlert(data.message || 'Erro ao excluir usuário.', true);
                return;
            }

            showUserModalAlert(`Usuário '${userEmail}' removido com sucesso!`, false);
            selectedUserIds.delete(userId);
            loadUserList();
        }
    } catch (err) {
        closeUserConfirmDeleteModal();
        showUserModalAlert('Falha de rede ao tentar excluir usuário(s).', true);
    }
}

// Fechamento com tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const confirmModal = document.getElementById('userConfirmDeleteModal');
        if (confirmModal && !confirmModal.classList.contains('hidden')) {
            closeUserConfirmDeleteModal();
            return;
        }
        const userModal = document.getElementById('userManagerModal');
        if (userModal && !userModal.classList.contains('hidden')) {
            closeUserManagerModal();
            return;
        }
        const alertModal = document.getElementById('userAlertSettingsModal');
        if (alertModal && !alertModal.classList.contains('hidden')) {
            closeUserAlertSettingsModal();
        }
    }
});

// Modal de Configurações Individuais de Alerta e Vinculação com o Telegram
function ensureUserAlertSettingsModal() {
    const existing = document.getElementById('userAlertSettingsModal');
    if (existing) {
        existing.remove();
    }

    const modalHTML = `
    <div id="userAlertSettingsModal" onclick="if(event.target === this) closeUserAlertSettingsModal()" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] hidden overflow-y-auto p-3 sm:p-4 flex justify-center sm:items-center">
        <div class="bg-surface dark:bg-surface-container-low border border-outline-variant rounded-2xl shadow-2xl max-w-lg w-full my-auto sm:my-auto max-h-none sm:max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <!-- Header -->
            <div class="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-outline-variant flex items-center justify-between shrink-0 bg-surface-container-low/90 sticky top-0 z-10 backdrop-blur-xs">
                <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
                        <span class="material-symbols-outlined text-[24px]">notifications_active</span>
                    </div>
                    <div class="min-w-0">
                        <h3 class="text-[15px] sm:text-[16px] font-bold text-on-surface leading-tight">Configurações de Alertas</h3>
                        <p class="text-[11px] text-on-surface-variant">Preferências individuais por usuário e integração com o Telegram</p>
                    </div>
                </div>
                <button type="button" onclick="closeUserAlertSettingsModal()" class="p-1 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer shrink-0" title="Fechar">
                    <span class="material-symbols-outlined text-[20px]">close</span>
                </button>
            </div>

            <!-- Feedback Alert -->
            <div id="userAlertModalMsg" class="hidden px-4 sm:px-5 py-2.5 text-[12px] font-medium border-b shrink-0"></div>

            <!-- Body Scrollable on Desktop, Natural Flow on Mobile -->
            <div class="p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 text-[12px] sm:text-[13px] sm:overflow-y-auto sm:flex-1">
                <!-- Card de Vínculo com o Telegram -->
                <div class="p-4 rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
                    <div class="flex items-center justify-between mb-3">
                        <div class="flex items-center gap-2 font-bold text-on-surface text-[14px]">
                            <svg class="w-5 h-5 text-[#229ED9]" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.37.74-.56 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06-.01.19-.03.28z"/>
                            </svg>
                            <span>Telegram Pessoal</span>
                        </div>
                        <span id="telegramStatusBadge" class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-outline-variant/30 text-on-surface-variant">Carregando...</span>
                    </div>

                    <div id="telegramUnlinkedBox" class="space-y-3">
                        <p class="text-[12px] text-on-surface-variant leading-relaxed">
                            Receba alertas imediatos de falha de fase, motores e níveis diretamente no seu Telegram.
                        </p>
                        <div class="flex flex-wrap items-center gap-2">
                            <button type="button" id="btnGenTelegramToken" onclick="generateTelegramPairingToken()" class="px-3.5 py-2 text-[12px] font-bold rounded-lg bg-[#229ED9] text-white hover:bg-[#1b8bc2] transition-all flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer">
                                <span class="material-symbols-outlined text-[16px]">qr_code_2</span>
                                <span>Gerar Código de Vinculação</span>
                            </button>
                        </div>
                        <div id="telegramTokenResult" class="hidden p-3 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-[12px] space-y-2">
                            <div class="font-bold text-sky-900 dark:text-sky-200">Seu código de pareamento:</div>
                            <div class="flex items-center gap-2">
                                <span id="pairingTokenDisplay" class="font-mono text-[18px] font-bold tracking-widest bg-white dark:bg-slate-900 px-3 py-1 rounded border border-sky-300 text-sky-600">------</span>
                                <span class="text-[11px] text-on-surface-variant">(Válido por 15 min)</span>
                            </div>
                            <p class="text-[11px] text-on-surface-variant">
                                Abra o bot no Telegram e envie: <code class="font-bold bg-surface px-1 py-0.5 rounded" id="pairingCommandDisplay">/conectar ------</code>
                            </p>
                            <a id="btnOpenBotLink" href="#" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[11px] font-bold text-[#229ED9] hover:underline pt-1">
                                <span>Abrir Bot no Telegram</span>
                                <span class="material-symbols-outlined text-[14px]">open_in_new</span>
                            </a>
                        </div>
                    </div>

                    <div id="telegramLinkedBox" class="hidden space-y-2.5">
                        <div class="flex items-center justify-between text-[12px]">
                            <span class="text-on-surface-variant">Chat vinculado:</span>
                            <span id="linkedChatNameDisplay" class="font-bold text-on-surface font-mono">--</span>
                        </div>
                        <div class="flex items-center justify-between pt-2 border-t border-outline-variant/60">
                            <span class="text-[11px] text-on-surface-variant">Deseja remover o vínculo?</span>
                            <button type="button" onclick="unlinkUserTelegram()" class="px-2.5 py-1 text-[11px] font-bold text-error border border-error/30 hover:bg-error-container/20 rounded transition-colors cursor-pointer">
                                Desvincular
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Toggles de Categorias de Alertas Divididos por Subsistema -->
                <div class="p-4 rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm space-y-4">
                    <div class="pb-2 border-b border-outline-variant/60">
                        <span class="font-bold text-on-surface text-[14px]">Canais de Alerta por Sistema</span>
                        <p class="text-[11px] text-on-surface-variant">Ative ou pause notificações de cada subsistema de forma independente</p>
                    </div>

                    <!-- Seção 1: Reservatórios & Bombas (CLP 1 e CLP 2) -->
                    <div class="space-y-2">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-1.5 text-[11px] font-bold text-primary uppercase tracking-wider">
                                <span class="material-symbols-outlined text-[15px]">water_drop</span>
                                <span>Reservatórios & Bombas (CLP 1 e 2)</span>
                            </div>
                            <div class="flex items-center gap-1 text-[10px] font-bold">
                                <button type="button" onclick="toggleAllClpAlerts(true)" class="px-2 py-0.5 rounded border border-outline-variant bg-surface hover:bg-emerald-50 hover:text-emerald-800 transition-colors cursor-pointer text-emerald-700">
                                    Ativar Todos
                                </button>
                                <button type="button" onclick="toggleAllClpAlerts(false)" class="px-2 py-0.5 rounded border border-outline-variant bg-surface hover:bg-rose-50 hover:text-rose-800 transition-colors cursor-pointer text-rose-700">
                                    Desativar Todos
                                </button>
                            </div>
                        </div>

                        <!-- Chave Master Geral para Alertas de Bombas & Reservatórios -->
                        <label class="flex items-center justify-between p-2 rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low transition-colors cursor-pointer border border-primary/30">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-primary text-[18px]">toggle_on</span>
                                <div>
                                    <span class="font-bold text-on-surface text-[12px] block">Alertas de Bombas e Níveis (Geral)</span>
                                    <span class="text-[10px] text-on-surface-variant block">Ativa ou silencia todos os canais de bombas e CLP</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userMasterClpAlerts" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="toggleAllClpAlerts(this.checked)">
                        </label>

                        <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/50">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-amber-600 text-[18px]">electric_bolt</span>
                                <div>
                                    <span class="font-medium text-on-surface text-[12px] block">Falta de Fase nos Quadros</span>
                                    <span class="text-[10px] text-on-surface-variant block">Alimentação elétrica trifásica dos reservatórios</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefPhase" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                        </label>

                        <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/50">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-red-600 text-[18px]">local_fire_department</span>
                                <div>
                                    <span class="font-medium text-on-surface text-[12px] block">Disparo Térmico de Bombas</span>
                                    <span class="text-[10px] text-on-surface-variant block">Sobrecarga elétrica em motores P-101, P-102 e Poço</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefThermal" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                        </label>

                        <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/50">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-rose-600 text-[18px]">power_off</span>
                                <div>
                                    <span class="font-medium text-on-surface text-[12px] block">Desconexão Modbus (CLP)</span>
                                    <span class="text-[10px] text-on-surface-variant block">Queda de comunicação com controladores em campo</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefClp" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                        </label>

                        <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/50">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-sky-600 text-[18px]">warning</span>
                                <div>
                                    <span class="font-medium text-on-surface text-[12px] block">Nível Crítico Baixo</span>
                                    <span class="text-[10px] text-on-surface-variant block">Boia I2 atuada com risco de desabastecimento</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefOverflow" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                        </label>

                        <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/50">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-purple-600 text-[18px]">psychology</span>
                                <div>
                                    <span class="font-medium text-on-surface text-[12px] block">Telemetria Analítica Preditiva</span>
                                    <span class="text-[10px] text-on-surface-variant block">Tempo excessivo em repouso ou ligado sem desligar</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefSmart" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                        </label>

                        <label class="flex items-center justify-between p-2 rounded-lg hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/50">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-emerald-600 text-[18px]">sync</span>
                                <div>
                                    <span class="font-medium text-on-surface text-[12px] block">Eventos de Bombas (Ligar / Desligar)</span>
                                    <span class="text-[10px] text-on-surface-variant block">Notificação informativa a cada partida de motor</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefPumps" class="rounded text-primary focus:ring-primary w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                        </label>

                        <!-- Sub-bloco: Comentários do Operador nas Bombas / CLP -->
                        <div class="p-2.5 rounded-lg border border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/30 dark:bg-indigo-950/20 space-y-2">
                            <label class="flex items-center justify-between cursor-pointer">
                                <div class="flex items-center gap-2">
                                    <span class="material-symbols-outlined text-indigo-600 text-[18px]">chat</span>
                                    <div>
                                        <span class="font-bold text-on-surface text-[12px] block">Comentários do Operador (Bombas & Reservatórios)</span>
                                        <span class="text-[10px] text-on-surface-variant block">Mensagens e notas operacionais de CLP</span>
                                    </div>
                                </div>
                                <input type="checkbox" id="userPrefOperatorComments" class="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                            </label>

                            <!-- Níveis de Severidade para CLP -->
                            <div class="pl-2.5 space-y-1.5 border-l-2 border-indigo-300 dark:border-indigo-800 ml-1">
                                <span class="text-[9px] uppercase font-bold text-on-surface-variant block">Receber por severidade:</span>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                                    <label class="flex items-center justify-between p-1.5 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/40 bg-surface">
                                        <span class="text-[11px] text-on-surface font-medium flex items-center gap-1">
                                            <span class="w-2 h-2 rounded-full bg-indigo-500"></span> Info
                                        </span>
                                        <input type="checkbox" id="userPrefOperatorInfo" class="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                                    </label>
                                    <label class="flex items-center justify-between p-1.5 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/40 bg-surface">
                                        <span class="text-[11px] text-on-surface font-medium flex items-center gap-1">
                                            <span class="w-2 h-2 rounded-full bg-amber-500"></span> Atenção
                                        </span>
                                        <input type="checkbox" id="userPrefOperatorWarning" class="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                                    </label>
                                    <label class="flex items-center justify-between p-1.5 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/40 bg-surface">
                                        <span class="text-[11px] text-on-surface font-medium flex items-center gap-1">
                                            <span class="w-2 h-2 rounded-full bg-rose-500"></span> Urgente
                                        </span>
                                        <input type="checkbox" id="userPrefOperatorCritical" class="rounded text-rose-600 focus:ring-rose-500 w-3.5 h-3.5 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Seção 2: Grupo Moto-Gerador & ATS (USCA) -->
                    <div class="space-y-2 pt-2 border-t border-outline-variant/60">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-1.5 text-[11px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                                <span class="material-symbols-outlined text-[15px]">bolt</span>
                                <span>Grupo Moto-Gerador &amp; ATS (USCA)</span>
                            </div>
                            <div class="flex items-center gap-1 text-[10px] font-bold">
                                <button type="button" onclick="toggleAllUscaAlerts(true)" class="px-2 py-0.5 rounded border border-outline-variant bg-surface hover:bg-emerald-50 hover:text-emerald-800 transition-colors cursor-pointer text-emerald-700">
                                    Ativar Todos
                                </button>
                                <button type="button" onclick="toggleAllUscaAlerts(false)" class="px-2 py-0.5 rounded border border-outline-variant bg-surface hover:bg-rose-50 hover:text-rose-800 transition-colors cursor-pointer text-rose-700">
                                    Desativar Todos
                                </button>
                            </div>
                        </div>

                        <!-- Chave Master Geral para Alertas do Gerador & ATS -->
                        <label class="flex items-center justify-between p-2 rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low transition-colors cursor-pointer border border-amber-500/30">
                            <div class="flex items-center gap-2">
                                <span class="material-symbols-outlined text-amber-600 text-[18px]">toggle_on</span>
                                <div>
                                    <span class="font-bold text-on-surface text-[12px] block">Alertas do Gerador e ATS (Geral)</span>
                                    <span class="text-[10px] text-on-surface-variant block">Ativa ou silencia todos os canais de alarmes da USCA</span>
                                </div>
                            </div>
                            <input type="checkbox" id="userPrefUsca" class="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" onchange="toggleAllUscaAlerts(this.checked)">
                        </label>

                        <!-- Painel de Seleção Detalhada por Categoria do Gerador (Idêntico ao gerador.html) -->
                        <div id="uscaAlarmsSubpanel" class="p-2.5 rounded-lg border border-outline-variant/50 bg-surface space-y-2">
                            <div class="flex items-center justify-between">
                                <span class="text-[10px] uppercase font-bold text-on-surface-variant block">Categorias de Alarmes da USCA:</span>
                                <div class="flex items-center gap-1 text-[10px] font-bold">
                                    <button type="button" onclick="toggleAllNavbarUscaCurrentCategory(true)" class="px-2 py-0.5 rounded border border-outline-variant bg-surface-container-low hover:bg-emerald-50 hover:text-emerald-800 transition-colors cursor-pointer text-emerald-700">
                                        Ativar
                                    </button>
                                    <button type="button" onclick="toggleAllNavbarUscaCurrentCategory(false)" class="px-2 py-0.5 rounded border border-outline-variant bg-surface-container-low hover:bg-rose-50 hover:text-rose-800 transition-colors cursor-pointer text-rose-700">
                                        Desativar
                                    </button>
                                </div>
                            </div>

                            <!-- Abas por Categoria -->
                            <div class="flex flex-wrap items-center gap-1 p-1 bg-surface-container-low rounded-lg border border-outline-variant/60">
                                <button type="button" id="tabNavUscaEvent" onclick="setNavbarUscaCategoryTab('EVENT')" class="px-2.5 py-1 rounded text-[10px] font-bold transition-all bg-primary text-on-primary shadow-xs cursor-pointer">
                                    🔄 Liga/Desliga
                                </button>
                                <button type="button" id="tabNavUscaShutdown" onclick="setNavbarUscaCategoryTab('SHUTDOWN')" class="px-2.5 py-1 rounded text-[10px] font-bold transition-all text-on-surface-variant hover:bg-surface hover:text-on-surface cursor-pointer">
                                    🛑 Paradas
                                </button>
                                <button type="button" id="tabNavUscaTrip" onclick="setNavbarUscaCategoryTab('TRIP')" class="px-2.5 py-1 rounded text-[10px] font-bold transition-all text-on-surface-variant hover:bg-surface hover:text-on-surface cursor-pointer">
                                    ⚠️ Desarmes
                                </button>
                                <button type="button" id="tabNavUscaWarning" onclick="setNavbarUscaCategoryTab('WARNING')" class="px-2.5 py-1 rounded text-[10px] font-bold transition-all text-on-surface-variant hover:bg-surface hover:text-on-surface cursor-pointer">
                                    🔔 Avisos
                                </button>
                            </div>

                            <!-- Lista de Alarmes da Categoria Ativa -->
                            <div id="navbarUscaAlarmCardsContainer" class="space-y-1.5 pr-1">
                                <!-- Gerado dinamicamente via JS -->
                            </div>
                        </div>

                        <!-- Sub-bloco: Comentários do Operador no Grupo Gerador (USCA) -->
                        <div class="p-2.5 rounded-lg border border-amber-300 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 space-y-2">
                            <label class="flex items-center justify-between cursor-pointer">
                                <div class="flex items-center gap-2">
                                    <span class="material-symbols-outlined text-amber-600 text-[18px]">chat</span>
                                    <div>
                                        <span class="font-bold text-on-surface text-[12px] block">Comentários do Operador (Grupo Gerador)</span>
                                        <span class="text-[10px] text-on-surface-variant block">Mensagens, notas de abastecimento e manutenção do gerador</span>
                                    </div>
                                </div>
                                <input type="checkbox" id="userPrefUscaOperatorComments" class="rounded text-amber-600 focus:ring-amber-500 w-4 h-4 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                            </label>

                            <!-- Níveis de Severidade para USCA -->
                            <div class="pl-2.5 space-y-1.5 border-l-2 border-amber-300 dark:border-amber-800 ml-1">
                                <span class="text-[9px] uppercase font-bold text-on-surface-variant block">Receber por severidade:</span>
                                <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                                    <label class="flex items-center justify-between p-1.5 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/40 bg-surface">
                                        <span class="text-[11px] text-on-surface font-medium flex items-center gap-1">
                                            <span class="w-2 h-2 rounded-full bg-indigo-500"></span> Info
                                        </span>
                                        <input type="checkbox" id="userPrefUscaOperatorInfo" class="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                                    </label>
                                    <label class="flex items-center justify-between p-1.5 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/40 bg-surface">
                                        <span class="text-[11px] text-on-surface font-medium flex items-center gap-1">
                                            <span class="w-2 h-2 rounded-full bg-amber-500"></span> Atenção
                                        </span>
                                        <input type="checkbox" id="userPrefUscaOperatorWarning" class="rounded text-amber-600 focus:ring-amber-500 w-3.5 h-3.5 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                                    </label>
                                    <label class="flex items-center justify-between p-1.5 rounded-md hover:bg-surface-container-low transition-colors cursor-pointer border border-outline-variant/40 bg-surface">
                                        <span class="text-[11px] text-on-surface font-medium flex items-center gap-1">
                                            <span class="w-2 h-2 rounded-full bg-rose-500"></span> Urgente
                                        </span>
                                        <input type="checkbox" id="userPrefUscaOperatorCritical" class="rounded text-rose-600 focus:ring-rose-500 w-3.5 h-3.5 cursor-pointer" onchange="markUserAlertSettingsChanged()">
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Footer -->
            <div class="px-4 sm:px-5 py-3 border-t border-outline-variant flex flex-col-reverse xs:flex-row items-stretch xs:items-center justify-end gap-2 shrink-0 bg-surface-container-low/90 sticky sm:static bottom-0 z-10 backdrop-blur-xs">
                <button type="button" onclick="closeUserAlertSettingsModal()" class="w-full xs:w-auto px-3.5 py-1.5 text-[12px] font-bold border border-outline-variant rounded-lg text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer text-center">
                    Fechar
                </button>
                <button type="button" id="btnSaveUserAlertSettings" onclick="saveUserAlertSettings()" class="w-full xs:w-auto px-4 py-1.5 text-[12px] font-bold rounded-lg bg-primary text-on-primary hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm active:scale-95 disabled:opacity-50 text-center">
                    <span class="material-symbols-outlined text-[16px]">save</span>
                    <span>Salvar</span>
                </button>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function openUserAlertSettingsModal() {
    const userDropdown = document.getElementById('userDropdown');
    if (userDropdown) userDropdown.classList.add('hidden');

    ensureUserAlertSettingsModal();
    const modal = document.getElementById('userAlertSettingsModal');
    if (modal) {
        document.body.classList.add('overflow-hidden');
        modal.classList.remove('hidden');
        loadUserAlertSettings();
    }
}
window.openUserAlertSettingsModal = openUserAlertSettingsModal;

function closeUserAlertSettingsModal() {
    const modal = document.getElementById('userAlertSettingsModal');
    if (modal) {
        modal.classList.add('hidden');
        const userModal = document.getElementById('userManagerModal');
        if (!userModal || userModal.classList.contains('hidden')) {
            document.body.classList.remove('overflow-hidden');
        }
    }
}
window.closeUserAlertSettingsModal = closeUserAlertSettingsModal;

function showUserAlertMsg(text, isError = false) {
    const msgEl = document.getElementById('userAlertModalMsg');
    if (!msgEl) return;
    msgEl.className = isError 
        ? 'px-5 py-2 text-[12px] font-medium bg-error/10 text-error border-b border-error/20 flex items-center gap-2'
        : 'px-5 py-2 text-[12px] font-medium bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-b border-emerald-500/20 flex items-center gap-2';
    msgEl.innerHTML = `<span class="material-symbols-outlined text-[16px]">${isError ? 'error' : 'check_circle'}</span><span>${text}</span>`;
    msgEl.classList.remove('hidden');
    setTimeout(() => {
        if (msgEl) msgEl.classList.add('hidden');
    }, 4500);
}

function markUserAlertSettingsChanged() {
    const btn = document.getElementById('btnSaveUserAlertSettings');
    if (btn) btn.disabled = false;
    updateClpMasterState();
    updateUscaMasterState();
}

function updateClpMasterState() {
    const master = document.getElementById('userMasterClpAlerts');
    if (!master) return;
    const clpChecks = [
        'userPrefPhase',
        'userPrefThermal',
        'userPrefClp',
        'userPrefOverflow',
        'userPrefSmart',
        'userPrefPumps',
        'userPrefOperatorComments'
    ].map(id => document.getElementById(id)).filter(Boolean);

    const checkedCount = clpChecks.filter(el => el.checked).length;
    if (checkedCount === 0) {
        master.checked = false;
        master.indeterminate = false;
    } else if (checkedCount === clpChecks.length) {
        master.checked = true;
        master.indeterminate = false;
    } else {
        master.checked = false;
        master.indeterminate = true;
    }
}
window.updateClpMasterState = updateClpMasterState;

function updateUscaMasterState() {
    const master = document.getElementById('userPrefUsca');
    if (!master) return;

    // Checa se há alarmes individuais desligados
    const totalDefs = navbarUscaDefinitions.length;
    let enabledDefsCount = 0;
    if (totalDefs > 0) {
        enabledDefsCount = navbarUscaDefinitions.filter(a => navbarUscaUserFilters[a.key] !== false).length;
    }

    const opComments = document.getElementById('userPrefUscaOperatorComments')?.checked;

    if (!master.checked && enabledDefsCount === 0 && !opComments) {
        master.indeterminate = false;
    } else if (master.checked && totalDefs > 0 && enabledDefsCount < totalDefs) {
        master.indeterminate = true;
    } else {
        master.indeterminate = false;
    }
}
window.updateUscaMasterState = updateUscaMasterState;

function toggleAllClpAlerts(state) {
    const clpFields = [
        'userPrefPhase',
        'userPrefThermal',
        'userPrefClp',
        'userPrefOverflow',
        'userPrefSmart',
        'userPrefPumps',
        'userPrefOperatorComments',
        'userPrefOperatorInfo',
        'userPrefOperatorWarning',
        'userPrefOperatorCritical'
    ];

    clpFields.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = Boolean(state);
    });

    const master = document.getElementById('userMasterClpAlerts');
    if (master) {
        master.checked = Boolean(state);
        master.indeterminate = false;
    }

    const saveBtn = document.getElementById('btnSaveUserAlertSettings');
    if (saveBtn) saveBtn.disabled = false;
}
window.toggleAllClpAlerts = toggleAllClpAlerts;

function toggleAllUscaAlerts(state) {
    // Altera o checkbox master
    const master = document.getElementById('userPrefUsca');
    if (master) {
        master.checked = Boolean(state);
        master.indeterminate = false;
    }

    // Altera todas as chaves de definições de alarmes da USCA
    navbarUscaDefinitions.forEach(a => {
        navbarUscaUserFilters[a.key] = Boolean(state);
    });

    // Atualiza os checkboxes de alarmes atualmente visíveis em tela
    const checks = document.querySelectorAll('.navbar-usca-check');
    checks.forEach(cb => {
        cb.checked = Boolean(state);
    });

    // Atualiza os canais de comentários do operador do grupo gerador
    const uscaFields = [
        'userPrefUscaOperatorComments',
        'userPrefUscaOperatorInfo',
        'userPrefUscaOperatorWarning',
        'userPrefUscaOperatorCritical'
    ];
    uscaFields.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.checked = Boolean(state);
    });

    const saveBtn = document.getElementById('btnSaveUserAlertSettings');
    if (saveBtn) saveBtn.disabled = false;
}
window.toggleAllUscaAlerts = toggleAllUscaAlerts;

async function loadUserAlertSettings() {
    try {
        const res = await fetch('/api/v1/notifications/user/settings', { credentials: 'include' });
        if (!res.ok) return;
        const data = await res.json();
        if (!data.success) return;

        const tg = data.telegram || {};
        const badge = document.getElementById('telegramStatusBadge');
        const unlinkedBox = document.getElementById('telegramUnlinkedBox');
        const linkedBox = document.getElementById('telegramLinkedBox');
        const chatNameEl = document.getElementById('linkedChatNameDisplay');

        if (tg.linked) {
            if (badge) {
                badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400';
                badge.textContent = 'Vinculado';
            }
            if (unlinkedBox) unlinkedBox.classList.add('hidden');
            if (linkedBox) linkedBox.classList.remove('hidden');
            const rawChatName = (tg.chatName || '').trim();
            const isDefaultOrEnvName = !rawChatName || rawChatName === 'Chat Privado' || rawChatName.startsWith('Config .env') || rawChatName === String(tg.chatId);
            if (chatNameEl) {
                chatNameEl.textContent = isDefaultOrEnvName ? `(ID: ${tg.chatId})` : `${rawChatName} (ID: ${tg.chatId})`;
            }
        } else {
            if (badge) {
                badge.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400';
                badge.textContent = 'Não Vinculado';
            }
            if (unlinkedBox) unlinkedBox.classList.remove('hidden');
            if (linkedBox) linkedBox.classList.add('hidden');
        }

        const filters = tg.filters || {};
        const setCheck = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.checked = Boolean(val);
        };

        setCheck('userPrefPhase', filters.filter_phase_fault !== false);
        setCheck('userPrefThermal', filters.filter_thermal_trip !== false);
        setCheck('userPrefClp', filters.filter_clp_disconnect !== false);
        setCheck('userPrefOverflow', filters.filter_overflow_alert !== false);
        setCheck('userPrefSmart', filters.filter_smart_alerts !== false);
        setCheck('userPrefPumps', Boolean(filters.filter_pump_events));
        setCheck('userPrefUsca', filters.filter_usca_alarms !== false);
        setCheck('userPrefOperatorComments', filters.filter_operator_comments !== false);
        setCheck('userPrefOperatorInfo', filters.filter_operator_info !== false);
        setCheck('userPrefOperatorWarning', filters.filter_operator_warning !== false);
        setCheck('userPrefOperatorCritical', filters.filter_operator_critical !== false);
        setCheck('userPrefUscaOperatorComments', filters.filter_usca_operator_comments !== false);
        setCheck('userPrefUscaOperatorInfo', filters.filter_usca_operator_info !== false);
        setCheck('userPrefUscaOperatorWarning', filters.filter_usca_operator_warning !== false);
        setCheck('userPrefUscaOperatorCritical', filters.filter_usca_operator_critical !== false);

        updateClpMasterState();

        // Carrega as definições detalhadas e filtros dos alarmes da USCA
        if (tg.uscaAlarms) {
            navbarUscaDefinitions = tg.uscaAlarms.definitions || [];
            navbarUscaUserFilters = tg.uscaAlarms.userFilters || {};
            renderNavbarUscaAlarmCards();
        }

        updateUscaMasterState();
    } catch (err) {
        // Silencioso se der falha de rede
    }
}

// Controle de abas e filtros detalhados de alarmes da USCA dentro do modal de preferências
let navbarUscaDefinitions = [];
let navbarUscaUserFilters = {};
let navbarCurrentUscaCategoryTab = 'EVENT';

function setNavbarUscaCategoryTab(category) {
    navbarCurrentUscaCategoryTab = category;
    const tabs = [
        { id: 'tabNavUscaEvent', cat: 'EVENT' },
        { id: 'tabNavUscaShutdown', cat: 'SHUTDOWN' },
        { id: 'tabNavUscaTrip', cat: 'TRIP' },
        { id: 'tabNavUscaWarning', cat: 'WARNING' },
    ];

    tabs.forEach(t => {
        const btn = document.getElementById(t.id);
        if (!btn) return;
        if (t.cat === category) {
            btn.className = 'px-2.5 py-1 rounded text-[10px] font-bold transition-all bg-primary text-on-primary shadow-xs cursor-pointer';
        } else {
            btn.className = 'px-2.5 py-1 rounded text-[10px] font-bold transition-all text-on-surface-variant hover:bg-surface hover:text-on-surface cursor-pointer';
        }
    });

    renderNavbarUscaAlarmCards();
}
window.setNavbarUscaCategoryTab = setNavbarUscaCategoryTab;

function renderNavbarUscaAlarmCards() {
    const container = document.getElementById('navbarUscaAlarmCardsContainer');
    if (!container) return;

    const filtered = navbarUscaDefinitions.filter(a => a.category === navbarCurrentUscaCategoryTab);
    if (filtered.length === 0) {
        container.innerHTML = '<div class="p-3 text-center text-on-surface-variant text-[11px]">Nenhum alarme disponível nesta categoria.</div>';
        return;
    }

    container.innerHTML = filtered.map(alarm => {
        const isChecked = navbarUscaUserFilters[alarm.key] !== false;
        let icon = 'warning';
        let color = 'text-amber-600';
        if (alarm.category === 'EVENT') {
            icon = 'sync_alt';
            color = 'text-emerald-600';
        } else if (alarm.category === 'SHUTDOWN') {
            icon = 'cancel';
            color = 'text-red-600';
        } else if (alarm.category === 'TRIP') {
            icon = 'offline_bolt';
            color = 'text-amber-600';
        } else {
            icon = 'notifications';
            color = 'text-sky-600';
        }

        return `
            <label class="flex items-center justify-between p-2 rounded-lg border border-outline-variant/60 bg-surface hover:bg-surface-container-high transition-colors cursor-pointer">
                <div class="flex items-center gap-2 min-w-0 pr-2">
                    <span class="material-symbols-outlined ${color} text-[18px] shrink-0">${icon}</span>
                    <div class="min-w-0">
                        <span class="font-bold text-on-surface text-[11px] block truncate">${alarm.name}</span>
                        <span class="text-[9px] text-on-surface-variant block truncate">${alarm.description}</span>
                    </div>
                </div>
                <input type="checkbox" data-key="${alarm.key}" class="navbar-usca-check rounded text-primary focus:ring-primary w-3.5 h-3.5 cursor-pointer shrink-0" ${isChecked ? 'checked' : ''} onchange="navbarUscaUserFilters['${alarm.key}'] = this.checked; markUserAlertSettingsChanged()">
            </label>
        `;
    }).join('');
}
window.renderNavbarUscaAlarmCards = renderNavbarUscaAlarmCards;

function toggleAllNavbarUscaCurrentCategory(state) {
    const filtered = navbarUscaDefinitions.filter(a => a.category === navbarCurrentUscaCategoryTab);
    filtered.forEach(a => {
        navbarUscaUserFilters[a.key] = state;
    });
    const checks = document.querySelectorAll('.navbar-usca-check');
    checks.forEach(cb => {
        cb.checked = state;
    });
    markUserAlertSettingsChanged();
}
window.toggleAllNavbarUscaCurrentCategory = toggleAllNavbarUscaCurrentCategory;

// Função global reutilizável para gerar código de vinculação do Telegram
window.generateTelegramPairingToken = async function(btnElementId, resultBoxId, tokenElId, cmdElId, linkElId) {
    const btn = document.getElementById(btnElementId || 'btnGenTelegramToken');
    if (btn) btn.disabled = true;

    try {
        const res = await fetch('/api/v1/notifications/user/telegram/token', {
            method: 'POST',
            credentials: 'include',
        });
        const data = await res.json();
        if (res.ok && data.success) {
            const resultBox = document.getElementById(resultBoxId || 'telegramTokenResult');
            const tokenEl = document.getElementById(tokenElId || 'pairingTokenDisplay');
            const cmdEl = document.getElementById(cmdElId || 'pairingCommandDisplay');
            const linkEl = document.getElementById(linkElId || 'btnOpenBotLink');

            if (tokenEl) tokenEl.textContent = data.token;
            if (cmdEl) cmdEl.textContent = `/conectar ${data.token}`;
            if (linkEl && data.startUrl) linkEl.href = data.startUrl;
            if (resultBox) resultBox.classList.remove('hidden');
        } else {
            if (typeof showUserAlertMsg === 'function') {
                showUserAlertMsg(data.error || 'Erro ao gerar código de pareamento.', true);
            } else {
                alert(data.error || 'Erro ao gerar código de pareamento.');
            }
        }
    } catch (err) {
        if (typeof showUserAlertMsg === 'function') {
            showUserAlertMsg('Falha de conexão com o servidor.', true);
        } else {
            alert('Falha de conexão com o servidor.');
        }
    } finally {
        if (btn) btn.disabled = false;
    }
};

async function generateTelegramPairingToken() {
    return window.generateTelegramPairingToken('btnGenTelegramToken', 'telegramTokenResult', 'pairingTokenDisplay', 'pairingCommandDisplay', 'btnOpenBotLink');
}

async function unlinkUserTelegram() {
    if (!confirm('Deseja realmente desvincular o Telegram da sua conta? Você deixará de receber notificações personalizadas.')) {
        return;
    }

    try {
        const res = await fetch('/api/v1/notifications/user/telegram/unlink', {
            method: 'POST',
            credentials: 'include',
        });
        const data = await res.json();
        if (res.ok && data.success) {
            showUserAlertMsg('Telegram desvinculado com sucesso!', false);
            loadUserAlertSettings();
        } else {
            showUserAlertMsg(data.error || 'Erro ao desvincular Telegram.', true);
        }
    } catch (err) {
        showUserAlertMsg('Falha ao desvincular Telegram.', true);
    }
}

async function saveUserAlertSettings() {
    const btn = document.getElementById('btnSaveUserAlertSettings');
    if (btn) btn.disabled = true;

    const payload = {
        filter_phase_fault: document.getElementById('userPrefPhase')?.checked,
        filter_thermal_trip: document.getElementById('userPrefThermal')?.checked,
        filter_clp_disconnect: document.getElementById('userPrefClp')?.checked,
        filter_overflow_alert: document.getElementById('userPrefOverflow')?.checked,
        filter_smart_alerts: document.getElementById('userPrefSmart')?.checked,
        filter_pump_events: document.getElementById('userPrefPumps')?.checked,
        filter_usca_alarms: document.getElementById('userPrefUsca')?.checked,
        filter_operator_comments: document.getElementById('userPrefOperatorComments')?.checked,
        filter_operator_info: document.getElementById('userPrefOperatorInfo')?.checked,
        filter_operator_warning: document.getElementById('userPrefOperatorWarning')?.checked,
        filter_operator_critical: document.getElementById('userPrefOperatorCritical')?.checked,
        filter_usca_operator_comments: document.getElementById('userPrefUscaOperatorComments')?.checked,
        filter_usca_operator_info: document.getElementById('userPrefUscaOperatorInfo')?.checked,
        filter_usca_operator_warning: document.getElementById('userPrefUscaOperatorWarning')?.checked,
        filter_usca_operator_critical: document.getElementById('userPrefUscaOperatorCritical')?.checked,
        usca_alarm_filters: navbarUscaUserFilters,
    };

    try {
        const res = await fetch('/api/v1/notifications/user/settings', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(payload),
        });

        const data = await res.json();
        if (res.ok && data.success) {
            showUserAlertMsg('Preferências salvas e sincronizadas com sucesso!', false);
        } else {
            showUserAlertMsg(data.error || 'Erro ao salvar preferências.', true);
        }
    } catch (err) {
        showUserAlertMsg('Falha de rede ao salvar configurações.', true);
    } finally {
        if (btn) btn.disabled = false;
    }
}

