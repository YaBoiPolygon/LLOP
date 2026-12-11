(() => {
    'use strict';

    // =========================================================================
    // Storage Keys & Default Data
    // =========================================================================
    const STORAGE_KEYS = {
        IB: 'llop_ib_state_v2',
        KOREAN: 'llop_korean_level_v1',
        BALANCE: 'llop_bank_balance_v1'
    };

    const IB_SUBJECT_CONFIG = [
        {
            id: 'math-aa',
            name: 'Math AA',
            level: 'HL',
            examLabel: 'Final Exams',
            examWeight: 0.80,
            iaLabel: 'Math IA (Exploration)',
            iaWeight: 0.20,
            iaMax: 20,
            defaultExam: 78,
            defaultIa: 16
        },
        {
            id: 'physics',
            name: 'Physics',
            level: 'HL',
            examLabel: 'Final Exams',
            examWeight: 0.80,
            iaLabel: 'Physics IA (Investigation)',
            iaWeight: 0.20,
            iaMax: 24,
            defaultExam: 76,
            defaultIa: 19
        },
        {
            id: 'chemistry',
            name: 'Chemistry',
            level: 'HL',
            examLabel: 'Final Exams',
            examWeight: 0.80,
            iaLabel: 'Chemistry IA (Investigation)',
            iaWeight: 0.20,
            iaMax: 24,
            defaultExam: 75,
            defaultIa: 19
        },
        {
            id: 'english',
            name: 'English',
            level: 'SL',
            examLabel: 'External Exams',
            examWeight: 0.70,
            iaLabel: 'Individual Oral (IO)',
            iaWeight: 0.30,
            iaMax: 40,
            defaultExam: 74,
            defaultIa: 30
        },
        {
            id: 'spanish',
            name: 'Spanish [Ab Initio]',
            level: 'SL',
            examLabel: 'External Exams',
            examWeight: 0.75,
            iaLabel: 'Individual Oral (IO)',
            iaWeight: 0.25,
            iaMax: 30,
            defaultExam: 78,
            defaultIa: 24
        },
        {
            id: 'geography',
            name: 'Geography',
            level: 'SL',
            examLabel: 'External Exams',
            examWeight: 0.75,
            iaLabel: 'Geography IA (Fieldwork)',
            iaWeight: 0.25,
            iaMax: 25,
            defaultExam: 80,
            defaultIa: 20
        }
    ];

    const CORE_MATRIX = {
        A: { A: 3, B: 3, C: 2, D: 2, E: 0 },
        B: { A: 3, B: 2, C: 2, D: 1, E: 0 },
        C: { A: 2, B: 2, C: 1, D: 0, E: 0 },
        D: { A: 2, B: 1, C: 0, D: 0, E: 0 },
        E: { A: 0, B: 0, C: 0, D: 0, E: 0 }
    };

    const TOPIK_LEVELS = [
        {
            level: 1,
            tier: 'TOPIK I',
            title: 'Basic Survival & Hangul',
            targetTag: '',
            description: 'Master Hangul, batchim pronunciation rules, basic honorifics, and ~800 high-frequency everyday words.'
        },
        {
            level: 2,
            tier: 'TOPIK I',
            title: 'Everyday Functional Korean',
            targetTag: '',
            description: 'Handle daily errands, campus conversations, and ~1,500–2,000 vocabulary items in simple paragraph structure.'
        },
        {
            level: 3,
            tier: 'TOPIK II',
            title: 'Lower Intermediate Bridge',
            targetTag: '',
            description: 'Transition from daily speech to structured reading, news comprehension, and introductory TOPIK II writing.'
        },
        {
            level: 4,
            tier: 'TOPIK II',
            title: 'Korea University Target',
            targetTag: 'Target',
            description: 'Core admission & scholarship benchmark: follow university-level topics, summarize arguments, and write coherent 쓰기 essays.'
        },
        {
            level: 5,
            tier: 'TOPIK II',
            title: 'Advanced Academic Fluency',
            targetTag: '',
            description: 'Analyze abstract, social, and technical texts smoothly with strong command of formal written Korean.'
        },
        {
            level: 6,
            tier: 'TOPIK II',
            title: 'Near-Native Mastery',
            targetTag: '',
            description: 'Full academic and professional proficiency for Korea University lectures, research, and Seoul business networking.'
        }
    ];

    const KOREAN_METHODS = [
        {
            title: 'Hangul & Batchim',
            icon: 'fa-font',
            description: 'Lock in vowel/consonant accuracy, double consonants, and sound-change assimilation rules early.'
        },
        {
            title: 'TTMIK / Grammar',
            icon: 'fa-book-open',
            description: 'Structured Talk To Me In Korean & TOPIK II grammar patterns with daily sentence drills.'
        },
        {
            title: 'Anki TOPIK Vocab Decks',
            icon: 'fa-layer-group',
            description: 'Spaced-repetition flashcards sorted by TOPIK I & II frequency bands with audio example cards.'
        },
        {
            title: 'Listening & Media Immersion',
            icon: 'fa-headphones',
            description: 'Daily Korean podcasts, YouTube vlogs, and Korea University campus content to build natural speed.'
        },
        {
            title: '쓰기 Essay Practice',
            icon: 'fa-pen-nib',
            description: 'Timed drills on TOPIK II questions 51–54 (sentence completion, data graph summary, and 600–700 char essay).'
        },
        {
            title: 'Past TOPIK Mock Papers',
            icon: 'fa-stopwatch',
            description: 'Full timed listening, reading, and writing simulations to track score progression toward Level 4+.'
        }
    ];

    const OPPORTUNITIES = [
        {
            title: 'Roblox AI Game Creation',
            status: 'Planning / Building',
            statusClass: 'building',
            description: 'Build Roblox games using AI-assisted workflows, then push growth with TikTok short-form videos and Roblox-native marketing to scale players and Robux/DevEx revenue.',
            tags: ['AI Workflows', 'Roblox Studio', 'TikTok Growth', 'DevEx']
        },
        {
            title: 'Estonia SMB Web Development',
            status: 'Active · 30 emails/day automation',
            statusClass: 'active',
            description: 'Active outreach business: automated system sending 30 cold emails/day to small businesses in Estonia; reply leads get custom websites built for them and convert into paying clients.',
            tags: ['Cold Email Automation', '30/day', 'Estonia SMBs', 'Client Websites']
        },
        {
            title: 'Personal Brand Instagram (~220 Followers)',
            status: 'Active-ish · ~220 followers',
            statusClass: 'steady',
            description: 'Long-term marketing channel centered on athleticism, calisthenics, and fun/educational reels. Currently posting ~once every 2 weeks due to exams (resuming steady cadence soon), building an audience ready for future sponsorships and personal product launches.',
            tags: ['Calisthenics', 'Athleticism', 'Reels', 'Brand Distribution']
        },
        {
            title: 'COR (Pure Non-Alkalized Cocoa)',
            status: 'Concept / Pipeline',
            statusClass: 'concept',
            description: 'Healthy food brand sourcing pure, non-alkalized cocoa from supplier at affordable pricing, with expansion ideas into pellets, bars, and functional snacks—designed to launch directly to the athletic Instagram following.',
            tags: ['Non-Alkalized Cocoa', 'Supplier Sourcing', 'Functional Snacks', 'D2C Launch']
        }
    ];

    // =========================================================================
    // State Helpers
    // =========================================================================
    function createDefaultIBState() {
        const subjects = {};
        IB_SUBJECT_CONFIG.forEach(sub => {
            subjects[sub.id] = {
                exam: sub.defaultExam,
                ia: sub.defaultIa
            };
        });
        return {
            subjects,
            tok: 'B',
            ee: 'B',
            casPassed: true
        };
    }

    function loadIBState() {
        const fallback = createDefaultIBState();
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.IB);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            const merged = createDefaultIBState();
            if (parsed && parsed.subjects) {
                IB_SUBJECT_CONFIG.forEach(sub => {
                    const saved = parsed.subjects[sub.id];
                    if (saved) {
                        merged.subjects[sub.id] = {
                            exam: clampNumber(saved.exam, 0, 100, sub.defaultExam),
                            ia: clampNumber(saved.ia, 0, sub.iaMax, sub.defaultIa)
                        };
                    }
                });
            }
            if (parsed && ['A', 'B', 'C', 'D', 'E'].includes(parsed.tok)) {
                merged.tok = parsed.tok;
            }
            if (parsed && ['A', 'B', 'C', 'D', 'E'].includes(parsed.ee)) {
                merged.ee = parsed.ee;
            }
            if (parsed && typeof parsed.casPassed === 'boolean') {
                merged.casPassed = parsed.casPassed;
            }
            return merged;
        } catch {
            return fallback;
        }
    }

    function saveIBState(state) {
        try {
            localStorage.setItem(STORAGE_KEYS.IB, JSON.stringify(state));
        } catch {
            // Ignore storage quota errors
        }
    }

    function loadKoreanLevel() {
        try {
            const val = parseInt(localStorage.getItem(STORAGE_KEYS.KOREAN) || '2', 10);
            return val >= 1 && val <= 6 ? val : 2;
        } catch {
            return 2;
        }
    }

    function saveKoreanLevel(level) {
        try {
            localStorage.setItem(STORAGE_KEYS.KOREAN, String(level));
        } catch {
            // Ignore storage errors
        }
    }

    function loadBalance() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.BALANCE);
            if (raw === null) return 0;
            const num = parseFloat(raw);
            return Number.isFinite(num) && num >= 0 ? Math.round(num * 100) / 100 : 0;
        } catch {
            return 0;
        }
    }

    function saveBalance(amount) {
        try {
            localStorage.setItem(STORAGE_KEYS.BALANCE, String(amount));
        } catch {
            // Ignore storage errors
        }
    }

    function clampNumber(val, min, max, fallback) {
        const num = Number(val);
        if (!Number.isFinite(num)) return fallback;
        return Math.min(max, Math.max(min, num));
    }

    function formatEuro(amount) {
        const rounded = Math.round(amount * 100) / 100;
        return Number.isInteger(rounded) ? `€${rounded.toLocaleString('en-US')}` : `€${rounded.toFixed(2)}`;
    }

    // =========================================================================
    // IB Calculation Logic
    // =========================================================================
    function percentToIBGrade(pct) {
        if (pct >= 80) return 7;
        if (pct >= 68) return 6;
        if (pct >= 56) return 5;
        if (pct >= 44) return 4;
        if (pct >= 32) return 3;
        if (pct >= 20) return 2;
        return 1;
    }

    function computeSubjectResult(subConfig, values) {
        const examPct = clampNumber(values.exam, 0, 100, subConfig.defaultExam);
        const iaRaw = clampNumber(values.ia, 0, subConfig.iaMax, subConfig.defaultIa);
        const iaPct = (iaRaw / subConfig.iaMax) * 100;

        const examContribution = examPct * subConfig.examWeight;
        const iaContribution = iaPct * subConfig.iaWeight;
        const weightedPct = examContribution + iaContribution;
        const grade = percentToIBGrade(weightedPct);

        return {
            examPct,
            iaRaw,
            iaPct,
            examContribution,
            iaContribution,
            weightedPct,
            grade
        };
    }

    function computeIBTotals(state) {
        let subjectsTotal = 0;
        const subjectResults = {};

        IB_SUBJECT_CONFIG.forEach(sub => {
            const res = computeSubjectResult(sub, state.subjects[sub.id]);
            subjectResults[sub.id] = res;
            subjectsTotal += res.grade;
        });

        const hasCoreFailGrade = state.tok === 'E' || state.ee === 'E';
        const corePoints = CORE_MATRIX[state.tok]?.[state.ee] ?? 0;
        const totalPoints = subjectsTotal + corePoints; // Max 42 + 3 = 45

        return {
            subjectResults,
            subjectsTotal,
            corePoints,
            totalPoints,
            hasCoreFailGrade,
            casPassed: state.casPassed
        };
    }

    // =========================================================================
    // App State
    // =========================================================================
    let ibState = loadIBState();
    let koreanLevel = loadKoreanLevel();
    let bankBalance = loadBalance();

    // =========================================================================
    // Navigation & Mobile Drawer
    // =========================================================================
    function initNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navDrawer = document.querySelector('.nav');
        const menuOverlay = document.querySelector('.menu-overlay');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('main > section[id]');

        function setMenuOpen(open) {
            if (!hamburger || !navDrawer) return;
            hamburger.classList.toggle('active', open);
            navDrawer.classList.toggle('active', open);
            document.body.classList.toggle('menu-open', open);
            hamburger.setAttribute('aria-expanded', String(open));
            if (menuOverlay) {
                menuOverlay.classList.toggle('active', open);
                menuOverlay.setAttribute('aria-hidden', String(!open));
            }
        }

        function showSection(sectionId) {
            const target = document.getElementById(sectionId);
            if (!target) return;

            sections.forEach(sec => sec.classList.toggle('active', sec.id === sectionId));
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
            });

            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        if (hamburger) {
            hamburger.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = navDrawer.classList.contains('active');
                setMenuOpen(!isOpen);
            });
        }

        if (menuOverlay) {
            menuOverlay.addEventListener('click', () => setMenuOpen(false));
        }

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute('data-section');
                if (sectionId) showSection(sectionId);
            });
        });

        const logoLink = document.querySelector('.logo[data-section]');
        if (logoLink) {
            logoLink.addEventListener('click', (e) => {
                e.preventDefault();
                showSection(logoLink.getAttribute('data-section'));
            });
        }

        // Home summary card navigation
        document.querySelectorAll('[data-nav-target]').forEach(card => {
            card.addEventListener('click', () => {
                const targetId = card.getAttribute('data-nav-target');
                if (targetId) showSection(targetId);
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navDrawer?.classList.contains('active')) {
                setMenuOpen(false);
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024 && navDrawer?.classList.contains('active')) {
                setMenuOpen(false);
            }
        });

        // Initial hash support or default to home
        const initialHash = window.location.hash.replace('#', '');
        if (initialHash && document.getElementById(initialHash)) {
            showSection(initialHash);
        } else {
            showSection('home');
        }
    }

    // =========================================================================
    // Home Command Center Sync
    // =========================================================================
    function syncHomeCards() {
        const totals = computeIBTotals(ibState);
        const homeIbScore = document.getElementById('home-ib-score');
        const homeIbBreakdown = document.getElementById('home-ib-breakdown');
        if (homeIbScore) {
            homeIbScore.textContent = `${totals.totalPoints} / 45`;
        }
        if (homeIbBreakdown) {
            homeIbBreakdown.textContent = `Subjects ${totals.subjectsTotal}/42 + Core ${totals.corePoints}/3`;
        }

        const activeTopik = TOPIK_LEVELS.find(t => t.level === koreanLevel) || TOPIK_LEVELS[0];
        const homeKoreanLevel = document.getElementById('home-korean-level');
        const homeKoreanSub = document.getElementById('home-korean-sub');
        if (homeKoreanLevel) {
            homeKoreanLevel.textContent = `${activeTopik.tier} Lv ${activeTopik.level}`;
        }
        if (homeKoreanSub) {
            homeKoreanSub.textContent = `Target: TOPIK II Lv 4+ · ${activeTopik.title}`;
        }

        const homeVenturesMetric = document.getElementById('home-ventures-metric');
        const homeVenturesSub = document.getElementById('home-ventures-sub');
        if (homeVenturesMetric) {
            homeVenturesMetric.textContent = `${OPPORTUNITIES.length} Tracks`;
        }
        if (homeVenturesSub) {
            homeVenturesSub.textContent = `Balance: ${formatEuro(bankBalance)} · 1 Active Outreach`;
        }
    }

    // =========================================================================
    // IB Tracker Rendering & Updates
    // =========================================================================
    function renderIBTracker() {
        const container = document.getElementById('ib-container');
        if (!container) return;

        container.innerHTML = `
            <div class="ib-scoreboard glass-panel">
                <div class="ib-scoreboard-top">
                    <div class="ib-total-block">
                        <div class="ib-total-score">
                            <span id="ib-total-points">0</span><span class="max-score"> / 45</span>
                        </div>
                        <span class="ib-breakdown-pill" id="ib-points-breakdown">Subjects: 0/42 + Core: 0/3</span>
                        <span class="ib-diploma-status ok" id="ib-diploma-status"></span>
                    </div>
                    <button type="button" class="btn-ghost" id="ib-reset-btn">
                        <i class="fas fa-rotate-left" aria-hidden="true"></i>
                        <span>Reset Defaults</span>
                    </button>
                </div>

                <div class="ib-meter-grid" id="ib-meter-grid" aria-label="45-point IB Diploma meter">
                    ${Array.from({ length: 45 }, (_, idx) => `<div class="ib-meter-segment" data-seg="${idx + 1}"></div>`).join('')}
                </div>
                <div class="ib-meter-legend">
                    <span>0 pts</span>
                    <span>Subjects (max 42) + TOK/EE Core (max 3) · CAS = Requirement only (0 bonus pts)</span>
                    <span>45 pts</span>
                </div>
            </div>

            <div class="subjects-grid" id="ib-subjects-grid">
                ${IB_SUBJECT_CONFIG.map(sub => {
                    const saved = ibState.subjects[sub.id];
                    const examPctLabel = Math.round(sub.examWeight * 100);
                    const iaPctLabel = Math.round(sub.iaWeight * 100);
                    const levelClass = sub.level.toLowerCase();

                    return `
                        <article class="subject-card glass-panel" data-subject-id="${sub.id}">
                            <div class="subject-header">
                                <div>
                                    <div class="subject-name-row">
                                        <h3>${sub.name}</h3>
                                        <span class="level-tag ${levelClass}">${sub.level}</span>
                                    </div>
                                    <div class="subject-weights">${sub.examLabel} ${examPctLabel}% + ${sub.iaLabel} ${iaPctLabel}% (0–${sub.iaMax})</div>
                                </div>
                                <div class="grade-badge" id="badge-${sub.id}">
                                    <span class="grade-badge-num" id="grade-${sub.id}">-/7</span>
                                    <span class="grade-badge-pct" id="pct-${sub.id}">--%</span>
                                </div>
                            </div>

                            <div class="slider-group">
                                <div class="slider-label-row">
                                    <label class="slider-label" for="exam-num-${sub.id}">${sub.examLabel} (%)</label>
                                    <span class="slider-meta" id="exam-contrib-${sub.id}">+0.0%</span>
                                </div>
                                <div class="slider-control-row">
                                    <input type="range" class="range-input" id="exam-range-${sub.id}" min="0" max="100" step="1" value="${saved.exam}" aria-label="${sub.name} exam percentage">
                                    <input type="number" class="num-input" id="exam-num-${sub.id}" min="0" max="100" step="1" value="${saved.exam}">
                                </div>
                            </div>

                            <div class="slider-group">
                                <div class="slider-label-row">
                                    <label class="slider-label" for="ia-num-${sub.id}">${sub.iaLabel} (0–${sub.iaMax})</label>
                                    <span class="slider-meta" id="ia-contrib-${sub.id}">0.0% · +0.0%</span>
                                </div>
                                <div class="slider-control-row">
                                    <input type="range" class="range-input" id="ia-range-${sub.id}" min="0" max="${sub.iaMax}" step="0.5" value="${saved.ia}" aria-label="${sub.name} IA raw score">
                                    <input type="number" class="num-input" id="ia-num-${sub.id}" min="0" max="${sub.iaMax}" step="0.5" value="${saved.ia}">
                                </div>
                            </div>

                            <div class="subject-formula" id="formula-${sub.id}"></div>
                        </article>
                    `;
                }).join('')}
            </div>

            <div class="core-panel glass-panel">
                <div class="core-panel-header">
                    <div>
                        <h2>Core Requirements (TOK + EE + CAS)</h2>
                        <p class="core-note">Official IB TOK × EE Matrix (0–3 points). CAS is mandatory for the Diploma and awards 0 bonus points.</p>
                    </div>
                    <span class="ib-breakdown-pill mono" id="core-points-badge">Core: 0 / 3</span>
                </div>

                <div class="core-controls-grid">
                    <div class="core-control-card">
                        <label for="tok-grade-select">Theory of Knowledge (TOK)</label>
                        <select id="tok-grade-select" class="core-select">
                            ${['A', 'B', 'C', 'D', 'E'].map(g => `<option value="${g}" ${ibState.tok === g ? 'selected' : ''}>Grade ${g}</option>`).join('')}
                        </select>
                        <span class="core-note">A (Excellent) → E (Elementary / Failing)</span>
                    </div>

                    <div class="core-control-card">
                        <label for="ee-grade-select">Extended Essay (EE)</label>
                        <select id="ee-grade-select" class="core-select">
                            ${['A', 'B', 'C', 'D', 'E'].map(g => `<option value="${g}" ${ibState.ee === g ? 'selected' : ''}>Grade ${g}</option>`).join('')}
                        </select>
                        <span class="core-note">A (Excellent) → E (Elementary / Failing)</span>
                    </div>

                    <div class="core-control-card">
                        <label>CAS (Creativity, Activity, Service)</label>
                        <button type="button" id="cas-toggle-btn" class="cas-toggle-btn ${ibState.casPassed ? '' : 'fail'}">
                            <span id="cas-toggle-text">${ibState.casPassed ? 'PASS — Completed' : 'FAIL — Incomplete'}</span>
                            <i class="fas ${ibState.casPassed ? 'fa-check-circle' : 'fa-exclamation-circle'}" aria-hidden="true"></i>
                        </button>
                        <span class="core-note">Diploma requirement — 0 bonus points (Max 42 + 3 = 45)</span>
                    </div>
                </div>

                <div class="core-warning hidden" id="core-warning" role="alert">
                    <i class="fas fa-triangle-exclamation" aria-hidden="true"></i>
                    <span id="core-warning-text"></span>
                </div>

                <p class="thresholds-note">
                    IB Grade Thresholds: ≥80% → 7 · ≥68% → 6 · ≥56% → 5 · ≥44% → 4 · ≥32% → 3 · ≥20% → 2 · &lt;20% → 1
                </p>
            </div>
        `;

        // Bind subject sliders & number inputs
        IB_SUBJECT_CONFIG.forEach(sub => {
            const examRange = document.getElementById(`exam-range-${sub.id}`);
            const examNum = document.getElementById(`exam-num-${sub.id}`);
            const iaRange = document.getElementById(`ia-range-${sub.id}`);
            const iaNum = document.getElementById(`ia-num-${sub.id}`);

            const updateExam = (val) => {
                const clamped = clampNumber(val, 0, 100, ibState.subjects[sub.id].exam);
                ibState.subjects[sub.id].exam = clamped;
                examRange.value = clamped;
                examNum.value = clamped;
                saveIBState(ibState);
                updateIBDisplay();
            };

            const updateIa = (val) => {
                const clamped = clampNumber(val, 0, sub.iaMax, ibState.subjects[sub.id].ia);
                ibState.subjects[sub.id].ia = clamped;
                iaRange.value = clamped;
                iaNum.value = clamped;
                saveIBState(ibState);
                updateIBDisplay();
            };

            examRange.addEventListener('input', () => updateExam(examRange.value));
            examNum.addEventListener('change', () => updateExam(examNum.value));
            iaRange.addEventListener('input', () => updateIa(iaRange.value));
            iaNum.addEventListener('change', () => updateIa(iaNum.value));
        });

        // Bind TOK, EE, CAS, Reset
        const tokSelect = document.getElementById('tok-grade-select');
        const eeSelect = document.getElementById('ee-grade-select');
        const casBtn = document.getElementById('cas-toggle-btn');
        const resetBtn = document.getElementById('ib-reset-btn');

        tokSelect.addEventListener('change', () => {
            ibState.tok = tokSelect.value;
            saveIBState(ibState);
            updateIBDisplay();
        });

        eeSelect.addEventListener('change', () => {
            ibState.ee = eeSelect.value;
            saveIBState(ibState);
            updateIBDisplay();
        });

        casBtn.addEventListener('click', () => {
            ibState.casPassed = !ibState.casPassed;
            saveIBState(ibState);
            updateIBDisplay();
        });

        resetBtn.addEventListener('click', () => {
            ibState = createDefaultIBState();
            saveIBState(ibState);
            renderIBTracker();
        });

        updateIBDisplay();
    }

    function updateIBDisplay() {
        const totals = computeIBTotals(ibState);

        // Update top scoreboard
        const totalEl = document.getElementById('ib-total-points');
        const breakdownEl = document.getElementById('ib-points-breakdown');
        const statusEl = document.getElementById('ib-diploma-status');
        const coreBadgeEl = document.getElementById('core-points-badge');

        if (totalEl) totalEl.textContent = totals.totalPoints;
        if (breakdownEl) {
            breakdownEl.textContent = `Subjects: ${totals.subjectsTotal}/42 + Core: ${totals.corePoints}/3`;
        }
        if (coreBadgeEl) {
            coreBadgeEl.textContent = `Core: ${totals.corePoints} / 3`;
        }

        // Update 45-segment meter
        document.querySelectorAll('#ib-meter-grid .ib-meter-segment').forEach((seg, index) => {
            const segNum = index + 1;
            const isEarned = segNum <= totals.totalPoints;
            const isCoreSeg = isEarned && segNum > totals.subjectsTotal;
            seg.classList.toggle('earned', isEarned);
            seg.classList.toggle('core-seg', isCoreSeg);
        });

        // Update each subject card
        IB_SUBJECT_CONFIG.forEach(sub => {
            const res = totals.subjectResults[sub.id];
            const gradeEl = document.getElementById(`grade-${sub.id}`);
            const pctEl = document.getElementById(`pct-${sub.id}`);
            const badgeEl = document.getElementById(`badge-${sub.id}`);
            const examContribEl = document.getElementById(`exam-contrib-${sub.id}`);
            const iaContribEl = document.getElementById(`ia-contrib-${sub.id}`);
            const formulaEl = document.getElementById(`formula-${sub.id}`);

            if (gradeEl) gradeEl.textContent = `${res.grade}/7`;
            if (pctEl) pctEl.textContent = `${res.weightedPct.toFixed(1)}%`;
            if (badgeEl) {
                badgeEl.classList.remove('mid', 'low');
                if (res.grade <= 3) badgeEl.classList.add('low');
                else if (res.grade <= 5) badgeEl.classList.add('mid');
            }
            if (examContribEl) {
                examContribEl.textContent = `Weight +${res.examContribution.toFixed(1)}%`;
            }
            if (iaContribEl) {
                iaContribEl.textContent = `${res.iaPct.toFixed(1)}% · Weight +${res.iaContribution.toFixed(1)}%`;
            }
            if (formulaEl) {
                formulaEl.innerHTML = `
                    <span>Exam ${res.examContribution.toFixed(1)}% + IA/IO ${res.iaContribution.toFixed(1)}%</span>
                    <strong>${res.weightedPct.toFixed(1)}% → Grade ${res.grade}/7</strong>
                `;
            }
        });

        // Update CAS button & Failing condition warnings
        const casBtn = document.getElementById('cas-toggle-btn');
        const casText = document.getElementById('cas-toggle-text');
        if (casBtn && casText) {
            casBtn.classList.toggle('fail', !totals.casPassed);
            casText.textContent = totals.casPassed ? 'PASS — Completed' : 'FAIL — Incomplete';
            const icon = casBtn.querySelector('i');
            if (icon) {
                icon.className = `fas ${totals.casPassed ? 'fa-check-circle' : 'fa-exclamation-circle'}`;
            }
        }

        const warnings = [];
        if (totals.hasCoreFailGrade) {
            warnings.push('Failing Condition: Grade E in TOK or Extended Essay prevents IB Diploma award regardless of total points.');
        }
        if (!totals.casPassed) {
            warnings.push('CAS Requirement Incomplete: CAS must be marked PASS to receive the IB Diploma (0 bonus points).');
        }
        if (totals.totalPoints < 24) {
            warnings.push('Minimum 24 total points required for IB Diploma.');
        }

        const coreWarningEl = document.getElementById('core-warning');
        const coreWarningTextEl = document.getElementById('core-warning-text');
        if (coreWarningEl && coreWarningTextEl) {
            if (warnings.length > 0) {
                coreWarningEl.classList.remove('hidden');
                coreWarningTextEl.textContent = warnings.join(' ');
            } else {
                coreWarningEl.classList.add('hidden');
            }
        }

        if (statusEl) {
            if (totals.hasCoreFailGrade || !totals.casPassed || totals.totalPoints < 24) {
                statusEl.className = 'ib-diploma-status warn';
                statusEl.innerHTML = '<i class="fas fa-triangle-exclamation" aria-hidden="true"></i><span>Diploma Condition Alert</span>';
            } else {
                statusEl.className = 'ib-diploma-status ok';
                statusEl.innerHTML = '<i class="fas fa-shield-check" aria-hidden="true"></i><span>Diploma Eligible</span>';
            }
        }

        syncHomeCards();
    }

    // =========================================================================
    // Korean for Korea University Section
    // =========================================================================
    function renderKoreanSection() {
        const container = document.getElementById('korean-container');
        if (!container) return;

        container.innerHTML = `
            <div class="korean-hero-grid">
                <div class="topik-selector-panel glass-panel">
                    <div class="topik-ring-layout">
                        <div class="level-circle" id="korean-level-circle">
                            <div class="level-circle-inner">
                                <span class="lv-code" id="korean-ring-code">Lv ${koreanLevel}</span>
                                <span class="lv-tier" id="korean-ring-tier">TOPIK I</span>
                            </div>
                        </div>
                        <div class="topik-active-info" id="korean-active-info"></div>
                    </div>

                    <span class="topik-buttons-label">Select Current TOPIK Level (Saved Automatically)</span>
                    <div class="topik-btn-row" id="topik-btn-row">
                        ${TOPIK_LEVELS.map(item => `
                            <button type="button" class="topik-btn ${item.level === 4 ? 'target' : ''} ${item.level === koreanLevel ? 'active' : ''}" data-topik-level="${item.level}">
                                <strong>Lv ${item.level}</strong>
                                <span>${item.level === 4 ? 'Target' : item.tier}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="ku-track-panel glass-panel">
                    <span class="section-kicker">고려대학교 (Korea University)</span>
                    <h2>Korea University Admission Track</h2>
                    <p>
                        Building Korean fluency before arriving in Seoul gives a direct edge for Korean-track admissions, scholarship competitiveness, and independent daily life around Anam campus.
                    </p>
                    <ul class="ku-checklist">
                        <li><i class="fas fa-check" aria-hidden="true"></i><span><strong>Target Benchmark:</strong> TOPIK II Level 4+ for Korean-track eligibility &amp; scholarship boost.</span></li>
                        <li><i class="fas fa-check" aria-hidden="true"></i><span><strong>Progression Path:</strong> Hangul &amp; batchim accuracy → TOPIK I core → TOPIK II Reading &amp; 쓰기 Writing.</span></li>
                        <li><i class="fas fa-check" aria-hidden="true"></i><span><strong>University Advantage:</strong> Easier networking, part-time opportunities, and seminar comprehension in Seoul.</span></li>
                    </ul>
                </div>
            </div>

            <h2 class="subsection-title">TOPIK Level Roadmap (Lv 1 – Lv 6)</h2>
            <div class="topik-roadmap-grid" id="topik-roadmap-grid">
                ${TOPIK_LEVELS.map(item => `
                    <article class="topik-level-card ${item.level === koreanLevel ? 'active' : ''} ${item.level === 4 ? 'target-card' : ''}" data-roadmap-level="${item.level}">
                        <div class="topik-card-top">
                            <h3>TOPIK Lv ${item.level}</h3>
                            <span class="topik-tier-badge ${item.level === 4 ? 'target' : ''}">${item.level === 4 ? 'KU Target · TOPIK II' : item.tier}</span>
                        </div>
                        <p><strong>${item.title}:</strong> ${item.description}</p>
                    </article>
                `).join('')}
            </div>

            <h2 class="subsection-title">6 Korean Study Methods</h2>
            <div class="methods-grid">
                ${KOREAN_METHODS.map(m => `
                    <article class="method-card glass-panel">
                        <h3><i class="fas ${m.icon}" aria-hidden="true"></i> ${m.title}</h3>
                        <p>${m.description}</p>
                    </article>
                `).join('')}
            </div>
        `;

        container.querySelectorAll('[data-topik-level]').forEach(btn => {
            btn.addEventListener('click', () => {
                const lv = parseInt(btn.getAttribute('data-topik-level'), 10);
                if (lv >= 1 && lv <= 6) {
                    koreanLevel = lv;
                    saveKoreanLevel(koreanLevel);
                    updateKoreanDisplay();
                }
            });
        });

        updateKoreanDisplay();
    }

    function updateKoreanDisplay() {
        const active = TOPIK_LEVELS.find(t => t.level === koreanLevel) || TOPIK_LEVELS[0];
        const progressPct = Math.round((active.level / 6) * 100);

        const circleEl = document.getElementById('korean-level-circle');
        const ringCodeEl = document.getElementById('korean-ring-code');
        const ringTierEl = document.getElementById('korean-ring-tier');
        const infoEl = document.getElementById('korean-active-info');

        if (circleEl) {
            circleEl.style.background = `conic-gradient(var(--accent-cyan) 0% ${progressPct}%, rgba(148, 163, 184, 0.14) ${progressPct}% 100%)`;
        }
        if (ringCodeEl) ringCodeEl.textContent = `Lv ${active.level}`;
        if (ringTierEl) ringTierEl.textContent = active.tier;

        if (infoEl) {
            const gapText = active.level < 4
                ? `${4 - active.level} level${4 - active.level > 1 ? 's' : ''} to KU Target (Lv 4)`
                : 'KU Target Reached (Lv 4+)';
            infoEl.innerHTML = `
                <h2>${active.tier} — Level ${active.level}</h2>
                <p>${active.title} · <span class="mono">${gapText}</span></p>
                <p>${active.description}</p>
            `;
        }

        document.querySelectorAll('[data-topik-level]').forEach(btn => {
            const lv = parseInt(btn.getAttribute('data-topik-level'), 10);
            btn.classList.toggle('active', lv === koreanLevel);
        });

        document.querySelectorAll('[data-roadmap-level]').forEach(card => {
            const lv = parseInt(card.getAttribute('data-roadmap-level'), 10);
            card.classList.toggle('active', lv === koreanLevel);
        });

        syncHomeCards();
    }

    // =========================================================================
    // Opportunities & Ventures (#bank)
    // =========================================================================
    function renderBankSection() {
        const container = document.getElementById('bank-container');
        if (!container) return;

        container.innerHTML = `
            <div class="bank-tracker-panel glass-panel">
                <div class="balance-display">
                    <div class="money-circle" id="bank-money-circle">${formatEuro(bankBalance)}</div>
                    <div class="balance-info">
                        <h2>Venture Earnings Tracker</h2>
                        <p>Interactive € balance persisted locally across sessions.</p>
                    </div>
                </div>

                <div class="balance-controls">
                    <div class="quick-add-row">
                        <button type="button" class="quick-btn" data-add-amount="25">+€25</button>
                        <button type="button" class="quick-btn" data-add-amount="50">+€50</button>
                        <button type="button" class="quick-btn" data-add-amount="100">+€100</button>
                        <button type="button" class="quick-btn" data-add-amount="250">+€250</button>
                    </div>
                    <div class="custom-balance-row">
                        <input type="number" id="custom-euro-input" class="custom-balance-input" placeholder="Amount (€)" step="1" aria-label="Custom euro amount">
                        <button type="button" class="btn-ghost" id="btn-add-custom">Add</button>
                        <button type="button" class="btn-ghost" id="btn-set-custom">Set</button>
                        <button type="button" class="btn-ghost" id="btn-reset-balance">Reset €0</button>
                    </div>
                </div>
            </div>

            <div class="opportunities-grid">
                ${OPPORTUNITIES.map(opp => `
                    <article class="opportunity-card glass-panel">
                        <div class="opp-header">
                            <h3>${opp.title}</h3>
                            <span class="status-pill ${opp.statusClass}">${opp.status}</span>
                        </div>
                        <p>${opp.description}</p>
                        <div class="opp-tags">
                            ${opp.tags.map(tag => `<span class="opp-tag">${tag}</span>`).join('')}
                        </div>
                    </article>
                `).join('')}
            </div>
        `;

        function updateBalance(newBalance) {
            bankBalance = Math.max(0, Math.round(newBalance * 100) / 100);
            saveBalance(bankBalance);
            const circle = document.getElementById('bank-money-circle');
            if (circle) {
                circle.textContent = formatEuro(bankBalance);
                circle.classList.remove('pulse');
                void circle.offsetWidth;
                circle.classList.add('pulse');
            }
            syncHomeCards();
        }

        container.querySelectorAll('[data-add-amount]').forEach(btn => {
            btn.addEventListener('click', () => {
                const delta = parseFloat(btn.getAttribute('data-add-amount'));
                if (Number.isFinite(delta)) updateBalance(bankBalance + delta);
            });
        });

        const customInput = document.getElementById('custom-euro-input');
        document.getElementById('btn-add-custom')?.addEventListener('click', () => {
            const val = parseFloat(customInput.value);
            if (Number.isFinite(val)) {
                updateBalance(bankBalance + val);
                customInput.value = '';
            }
        });

        document.getElementById('btn-set-custom')?.addEventListener('click', () => {
            const val = parseFloat(customInput.value);
            if (Number.isFinite(val) && val >= 0) {
                updateBalance(val);
                customInput.value = '';
            }
        });

        document.getElementById('btn-reset-balance')?.addEventListener('click', () => {
            updateBalance(0);
            if (customInput) customInput.value = '';
        });

        syncHomeCards();
    }

    // =========================================================================
    // Boot
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        renderIBTracker();
        renderKoreanSection();
        renderBankSection();
        syncHomeCards();
    });
})();
