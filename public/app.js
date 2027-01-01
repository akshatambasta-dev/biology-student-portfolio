(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  var EMAIL_ADDRESS = 'kavya.subramanian@students.example.edu';
  var DRAWER_CLOSE_MS = 260;
  var COPY_STATUS_MS = 3500;

  var STUDIES = {
    'vascular-hypoxia': {
      code: 'BIO-2026-04',
      title: 'Endothelial Branching Under Mild Hypoxia',
      meta: 'IISER Pune Vascular Morphogenesis Lab · 2025–2026 · Undergraduate thesis inquiry',
      abstract:
        'Controlled mild hypoxia (3% O2 for 24 hours) induces compensatory capillary sprouting while altering junctional tortuosity across primary endothelial networks. Across 314 confocal z-stacks drawn from 48 biological specimens, automated graph skeletonization resolved a 14.6% upward shift in total vessel density relative to normoxic controls (21% O2, Welch t-test p = 0.0041), with branch bifurcation angles concentrating near 64 degrees. Ongoing follow-up assays pair VEGFA RT-qPCR panels with CRISPRi knockdown lines to separate HIF-1a-mediated sprouting from lumen remodeling.',
      metrics: [
        { label: 'Z-stacks', value: '314' },
        { label: 'Specimens', value: 'n = 48' },
        { label: 'Density shift', value: '+14.6%' },
        { label: 'Significance', value: 'p = 0.0041' }
      ],
      protocol: [
        'Culture primary endothelial monolayers on growth-factor-reduced matrix until early cord formation.',
        'Randomize paired wells to normoxia (21% O2) or mild hypoxia chamber (3% O2, 5% CO2) for 24 hours.',
        'Fix in 4% paraformaldehyde, permeabilize, and immunostain CD31/PECAM-1 with DAPI nuclear counterstain.',
        'Acquire 1.0 um optical z-stacks on a laser-scanning confocal microscope at 20x magnification.',
        'Apply rolling-ball background subtraction, Otsu thresholding, and VascTrace skeleton extraction.',
        'Quantify vessel density, branch points per mm2, and mean bifurcation angle using mixed-effects models in R.'
      ],
      links: [
        { label: 'View preprint entry', href: '#publications', internal: true },
        { label: 'Methods & wet-lab ledger', href: '#methods', internal: true },
        { label: 'Sample dataset metadata', href: 'https://example.org/biology-portfolio/bio-2026-04-metadata' }
      ]
    },
    'rosa-pollinators': {
      code: 'ECO-2025-11',
      title: 'Pollinator Fidelity in Rosa canina',
      meta: 'NCBS Bengaluru Summer Rotation · 2025 · Field pollination ecology',
      abstract:
        'Timed diurnal visitation surveys across Western Ghats alpine and sub-alpine meadow patches tested whether patch fragmentation shifts floral constancy among native bee and syrphid visitors on Rosa canina. Across 427 standardized line transects, 19 pollinator morphospecies were recorded with an overall floral constancy index of 62.4%. Solitary bees maintained high consecutive flower fidelity in dense stands, whereas generalist dipterans switched more frequently toward co-flowering Asteraceae along disturbed trail margins.',
      metrics: [
        { label: 'Transects', value: '427' },
        { label: 'Morphospecies', value: '19' },
        { label: 'Floral constancy', value: '62.4%' },
        { label: 'Season', value: '2025' }
      ],
      protocol: [
        'Establish 50 m x 2 m belt transects stratified by elevation and canopy edge distance prior to peak bloom.',
        'Conduct 15-minute focal observations between 07:30 and 12:30 under clear or lightly overcast conditions.',
        'Log consecutive inter-flower transitions per individual visitor to calculate Bateman floral constancy.',
        'Collect voucher insects for morphospecies confirmation and press reference flora for herbarium logs.',
        'Record ambient temperature, relative humidity, and floral display count alongside each survey bout.',
        'Fit binomial generalized linear mixed models in R (tidyverse, lme4) with site and date random intercepts.'
      ],
      links: [
        { label: 'View poster citation', href: '#publications', internal: true },
        { label: 'Field notebook plate', href: '#methods', internal: true },
        { label: 'Sample transect table', href: 'https://example.org/biology-portfolio/eco-2025-11-transects' }
      ]
    },
    'vasc-trace': {
      code: 'TOOL-2026-02',
      title: 'VascTrace: Skeletonization CLI',
      meta: 'Open-source Python + scikit-image pipeline · 2026 · Reproducible image analysis',
      abstract:
        'VascTrace is a lightweight command-line tool built to replace repetitive manual vessel tracing in ImageJ macros during batch hypoxia screens. Built on NumPy, SciPy, and scikit-image, it projects calibrated confocal z-stacks, extracts pruned morphological skeletons, and writes tidy CSV graph summaries ready for R modeling. Benchmarked against blinded manual annotations across all 314 validation z-stacks, the pipeline achieved 0.89 IoU overlap with a median runtime of 1.4 seconds per stack on standard laptop hardware.',
      metrics: [
        { label: 'Validation IoU', value: '0.89' },
        { label: 'Median runtime', value: '1.4 s / stack' },
        { label: 'Stacks validated', value: '314' },
        { label: 'Stack', value: 'Python' }
      ],
      protocol: [
        'Ingest 16-bit TIFF or OME-TIFF z-stacks along with voxel calibration metadata (x, y, z spacing).',
        'Generate variance-filtered maximum intensity projections and normalize local illumination drift.',
        'Segment candidate vessel masks with adaptive Frangi vesselness filtering and hysteresis thresholds.',
        'Skeletonize binary masks and prune terminal spurs shorter than the user-defined vessel radius floor.',
        'Convert centerline voxels into weighted adjacency graphs to extract nodes, segments, and junctions.',
        'Export per-stack CSV metrics, QC overlay PNGs, and a JSON run manifest for full reproducibility.'
      ],
      links: [
        { label: 'View software dataset entry', href: '#publications', internal: true },
        { label: 'Request code access', href: 'mailto:' + EMAIL_ADDRESS + '?subject=VascTrace%20pipeline%20inquiry', internal: true },
        { label: 'Sample repository link', href: 'https://example.org/biology-portfolio/vasctrace-cli' }
      ]
    }
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHref(url) {
    var trimmed = String(url || '').trim();
    if (!trimmed) {
      return '#';
    }
    if (
      trimmed.charAt(0) === '#' ||
      trimmed.charAt(0) === '/' ||
      /^https?:\/\//i.test(trimmed) ||
      /^mailto:/i.test(trimmed)
    ) {
      return trimmed;
    }
    return '#';
  }

  var reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function bindMediaChange(query, handler) {
    if (!query) {
      return;
    }
    if (typeof query.addEventListener === 'function') {
      query.addEventListener('change', handler);
    } else if (typeof query.addListener === 'function') {
      query.addListener(handler);
    }
  }

  /* 1. Dynamic hero specimen video controls */
  function initHeroVideo() {
    var video = document.getElementById('hero-video');
    var toggleBtn = document.getElementById('hero-video-toggle');
    var replayBtn = document.getElementById('hero-video-replay');

    if (!video || !toggleBtn) {
      return;
    }

    function setToggleState(isPaused) {
      toggleBtn.textContent = isPaused ? 'Play specimen' : 'Pause specimen';
      toggleBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
    }

    function safePlay() {
      try {
        var playPromise = video.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(function () {
              setToggleState(false);
            })
            .catch(function () {
              setToggleState(true);
            });
        } else {
          setToggleState(video.paused);
        }
      } catch (_err) {
        setToggleState(true);
      }
    }

    video.addEventListener('play', function () {
      setToggleState(false);
    });

    video.addEventListener('pause', function () {
      setToggleState(true);
    });

    if (prefersReducedMotion()) {
      video.pause();
      setToggleState(true);
    } else {
      setToggleState(video.paused);
    }

    bindMediaChange(reducedMotionQuery, function (event) {
      if (event.matches) {
        video.pause();
        setToggleState(true);
      }
    });

    toggleBtn.addEventListener('click', function () {
      if (video.paused || video.ended) {
        safePlay();
      } else {
        video.pause();
        setToggleState(true);
      }
    });

    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        try {
          video.currentTime = 0;
        } catch (_err) {
          /* Ignore seek errors before metadata is ready */
        }
        safePlay();
      });
    }
  }

  /* 2. Mobile navigation drawer */
  function initMobileNav() {
    var toggleBtn = document.getElementById('menu-toggle');
    var nav = document.getElementById('site-nav');

    if (!toggleBtn || !nav) {
      return;
    }

    function isOpen() {
      return nav.classList.contains('is-open');
    }

    function setOpen(open, restoreFocus) {
      nav.classList.toggle('is-open', open);
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open && restoreFocus) {
        toggleBtn.focus();
      }
    }

    toggleBtn.addEventListener('click', function () {
      setOpen(!isOpen(), false);
    });

    nav.addEventListener('click', function (event) {
      var target = event.target.closest('a, button');
      if (target && isOpen()) {
        setOpen(false, false);
      }
    });

    document.addEventListener('click', function (event) {
      if (!isOpen()) {
        return;
      }
      if (!nav.contains(event.target) && !toggleBtn.contains(event.target)) {
        setOpen(false, false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false, true);
      }
    });

    var desktopQuery = window.matchMedia ? window.matchMedia('(min-width: 961px)') : null;
    bindMediaChange(desktopQuery, function (event) {
      if (event.matches && isOpen()) {
        setOpen(false, false);
      }
    });
  }

  /* 3. Sticky chapter rail spy & calm reveals (IntersectionObserver only) */
  function initRailSpy() {
    var sectionIds = ['research', 'methods', 'publications', 'curriculum', 'contact'];
    var sections = [];
    var linksById = {};

    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      var link = document.querySelector('.rail-link[href="#' + id + '"]');
      if (section && link) {
        sections.push(section);
        linksById[id] = link;
      }
    });

    if (!sections.length) {
      return;
    }

    function activateLink(activeId) {
      sectionIds.forEach(function (id) {
        var link = linksById[id];
        if (!link) {
          return;
        }
        var active = id === activeId;
        link.classList.toggle('is-active', active);
        if (active) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    var currentActive = sections[0].id;
    activateLink(currentActive);

    if (typeof window.IntersectionObserver !== 'function') {
      return;
    }

    var visibleRatios = {};

    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            visibleRatios[entry.target.id] = entry.intersectionRatio;
          } else {
            delete visibleRatios[entry.target.id];
          }
        });

        var candidate = null;
        for (var i = 0; i < sections.length; i += 1) {
          var id = sections[i].id;
          if (Object.prototype.hasOwnProperty.call(visibleRatios, id)) {
            candidate = id;
            break;
          }
        }

        if (candidate && candidate !== currentActive) {
          currentActive = candidate;
          activateLink(currentActive);
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0, 0.15, 0.4, 0.7]
      }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  function initReveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!items.length) {
      return;
    }

    if (prefersReducedMotion() || typeof window.IntersectionObserver !== 'function') {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
      }
    );

    items.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* 4. Interactive figure / data switcher */
  function initFigureSwitcher() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-fig-tab]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[data-fig-panel]'));

    if (!tabs.length || !panels.length) {
      return;
    }

    function activateTab(key, moveFocus) {
      tabs.forEach(function (tab) {
        var isMatch = tab.getAttribute('data-fig-tab') === key;
        tab.classList.toggle('is-active', isMatch);
        tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        tab.setAttribute('tabindex', isMatch ? '0' : '-1');
        if (isMatch && moveFocus) {
          tab.focus();
        }
      });

      panels.forEach(function (panel) {
        var isMatch = panel.getAttribute('data-fig-panel') === key;
        panel.hidden = !isMatch;
      });
    }

    var initialTab =
      tabs.find(function (tab) {
        return tab.getAttribute('aria-selected') === 'true' || tab.classList.contains('is-active');
      }) || tabs[0];

    activateTab(initialTab.getAttribute('data-fig-tab'), false);

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activateTab(tab.getAttribute('data-fig-tab'), false);
      });

      tab.addEventListener('keydown', function (event) {
        var nextIndex = index;
        if (event.key === 'ArrowRight') {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = tabs.length - 1;
        } else {
          return;
        }

        event.preventDefault();
        activateTab(tabs[nextIndex].getAttribute('data-fig-tab'), true);
      });
    });
  }

  /* 5. Lab monograph slide-over drawer */
  function initMonographDrawer() {
    var overlay = document.getElementById('monograph-overlay');
    var drawer = document.getElementById('monograph-drawer');
    var closeBtn = document.getElementById('monograph-close');

    var codeEl = document.getElementById('monograph-code');
    var titleEl = document.getElementById('monograph-title');
    var metaEl = document.getElementById('monograph-meta');
    var abstractEl = document.getElementById('monograph-abstract');
    var protocolEl = document.getElementById('monograph-protocol');
    var metricsEl = document.getElementById('monograph-metrics');
    var linksEl = document.getElementById('monograph-links');

    if (!overlay || !drawer) {
      return;
    }

    var closeTimer = null;
    var lastTrigger = null;
    var previousBodyOverflow = '';

    function isOpen() {
      return !drawer.hidden && drawer.classList.contains('is-open');
    }

    function renderStudy(study) {
      if (codeEl) {
        codeEl.textContent = study.code;
      }
      if (titleEl) {
        titleEl.textContent = study.title;
      }
      if (metaEl) {
        metaEl.textContent = study.meta;
      }
      if (abstractEl) {
        abstractEl.textContent = study.abstract;
      }
      if (protocolEl) {
        protocolEl.innerHTML = study.protocol
          .map(function (step) {
            return '<li>' + escapeHtml(step) + '</li>';
          })
          .join('');
      }
      if (metricsEl) {
        var metricRows = study.metrics
          .map(function (metric) {
            return (
              '<div class="monograph-metric">' +
              '<dt>' +
              escapeHtml(metric.label) +
              '</dt>' +
              '<dd>' +
              escapeHtml(metric.value) +
              '</dd>' +
              '</div>'
            );
          })
          .join('');
        metricsEl.innerHTML = '<dl class="monograph-metrics-grid">' + metricRows + '</dl>';
      }
      if (linksEl) {
        linksEl.innerHTML = study.links
          .map(function (link) {
            var href = safeHref(link.href);
            var isExternal = /^https?:\/\//i.test(href);
            var attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
            var internalAttr = link.internal ? ' data-monograph-internal="true"' : '';
            return (
              '<a class="monograph-link" href="' +
              escapeHtml(href) +
              '"' +
              attrs +
              internalAttr +
              '>' +
              escapeHtml(link.label) +
              '</a>'
            );
          })
          .join('');
      }
    }

    function openDrawer(studyKey, triggerEl) {
      var study = STUDIES[studyKey];
      if (!study) {
        return;
      }

      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }

      if (!isOpen()) {
        previousBodyOverflow = document.body.style.overflow;
      }

      lastTrigger = triggerEl || document.activeElement;
      renderStudy(study);

      overlay.hidden = false;
      drawer.hidden = false;
      document.body.style.overflow = 'hidden';

      /* Ensure initial closed transform paints before transitioning open */
      void drawer.offsetWidth;

      window.requestAnimationFrame(function () {
        overlay.classList.add('is-open');
        drawer.classList.add('is-open');
        if (closeBtn) {
          closeBtn.focus({ preventScroll: true });
        } else {
          drawer.focus({ preventScroll: true });
        }
      });
    }

    function closeDrawer(restoreFocus) {
      if (drawer.hidden && overlay.hidden) {
        return;
      }

      overlay.classList.remove('is-open');
      drawer.classList.remove('is-open');
      document.body.style.overflow = previousBodyOverflow;

      if (closeTimer) {
        window.clearTimeout(closeTimer);
      }

      closeTimer = window.setTimeout(function () {
        overlay.hidden = true;
        drawer.hidden = true;
        closeTimer = null;

        if (restoreFocus && lastTrigger && typeof lastTrigger.focus === 'function' && lastTrigger.isConnected) {
          lastTrigger.focus();
        }
      }, DRAWER_CLOSE_MS);
    }

    document.addEventListener('click', function (event) {
      var trigger = event.target.closest('[data-study-open]');
      if (!trigger) {
        return;
      }
      var studyKey = trigger.getAttribute('data-study-open');
      if (studyKey && STUDIES[studyKey]) {
        event.preventDefault();
        openDrawer(studyKey, trigger);
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeDrawer(true);
      });
    }

    overlay.addEventListener('click', function () {
      closeDrawer(true);
    });

    drawer.addEventListener('click', function (event) {
      var link = event.target.closest('a[data-monograph-internal="true"]');
      if (link) {
        var href = link.getAttribute('href') || '';
        if (href.charAt(0) === '#') {
          closeDrawer(false);
        }
      }
    });

    document.addEventListener('keydown', function (event) {
      if (drawer.hidden) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key === 'Tab') {
        var focusable = Array.prototype.slice
          .call(
            drawer.querySelectorAll(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
            )
          )
          .filter(function (el) {
            return !el.hidden && el.offsetParent !== null;
          });

        if (!focusable.length) {
          return;
        }

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* 6. Bibliography filter */
  function initBibliographyFilter() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-pub-filter]'));
    var rows = Array.prototype.slice.call(document.querySelectorAll('[data-pub-type]'));

    if (!buttons.length || !rows.length) {
      return;
    }

    function applyFilter(filterKey) {
      buttons.forEach(function (button) {
        var active = button.getAttribute('data-pub-filter') === filterKey;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      rows.forEach(function (row) {
        var rowType = row.getAttribute('data-pub-type');
        row.hidden = filterKey !== 'all' && rowType !== filterKey;
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        applyFilter(button.getAttribute('data-pub-filter') || 'all');
      });
    });

    var activeButton =
      buttons.find(function (button) {
        return button.classList.contains('is-active') || button.getAttribute('aria-pressed') === 'true';
      }) || buttons[0];

    applyFilter(activeButton.getAttribute('data-pub-filter') || 'all');
  }

  /* 7. Print CV buttons */
  function initPrintButtons() {
    document.addEventListener('click', function (event) {
      var printTrigger = event.target.closest('[data-print-cv]');
      if (!printTrigger) {
        return;
      }
      event.preventDefault();
      window.print();
    });
  }

  /* 8. Copy email with safe textarea fallback */
  function initCopyEmail() {
    var copyBtn = document.getElementById('copy-email-btn');
    var statusEl = document.getElementById('copy-email-status');

    if (!copyBtn) {
      return;
    }

    var statusTimer = null;

    function showStatus(message) {
      if (!statusEl) {
        return;
      }
      statusEl.textContent = message;
      if (statusTimer) {
        window.clearTimeout(statusTimer);
      }
      statusTimer = window.setTimeout(function () {
        statusEl.textContent = '';
        statusTimer = null;
      }, COPY_STATUS_MS);
    }

    function fallbackCopy(text) {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, text.length);

      var succeeded = false;
      try {
        succeeded = document.execCommand('copy');
      } catch (_err) {
        succeeded = false;
      }

      document.body.removeChild(textarea);
      return succeeded;
    }

    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(EMAIL_ADDRESS)
          .then(function () {
            showStatus('Copied ' + EMAIL_ADDRESS);
          })
          .catch(function () {
            if (fallbackCopy(EMAIL_ADDRESS)) {
              showStatus('Copied ' + EMAIL_ADDRESS);
            } else {
              showStatus('Select and copy: ' + EMAIL_ADDRESS);
            }
          });
        return;
      }

      if (fallbackCopy(EMAIL_ADDRESS)) {
        showStatus('Copied ' + EMAIL_ADDRESS);
      } else {
        showStatus('Select and copy: ' + EMAIL_ADDRESS);
      }
    });
  }

  function init() {
    initHeroVideo();
    initMobileNav();
    initRailSpy();
    initReveals();
    initFigureSwitcher();
    initMonographDrawer();
    initBibliographyFilter();
    initPrintButtons();
    initCopyEmail();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
