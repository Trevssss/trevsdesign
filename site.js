(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  const storedTheme = localStorage.getItem('trevs-theme');

  if (storedTheme) root.dataset.theme = storedTheme;

  const updateHeader = () => document.querySelector('.site-header')?.classList.toggle('is-condensed', window.scrollY > 24);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  themeToggle?.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nextTheme;
    localStorage.setItem('trevs-theme', nextTheme);
    themeToggle.setAttribute('aria-label', `Switch to ${nextTheme === 'dark' ? 'light' : 'dark'} mode`);
  });

  menuToggle?.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    nav?.classList.toggle('is-open', !open);
  });

  nav?.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuToggle?.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });

  const posterButtons = document.querySelectorAll('[data-poster-select]');
  const posters = document.querySelectorAll('[data-poster]');
  const selectPoster = (index) => {
    posters.forEach((poster) => {
      const isSelected = poster.dataset.poster === String(index);
      poster.classList.toggle('is-front', isSelected);
      poster.classList.toggle('is-back', !isSelected);
      poster.style.zIndex = isSelected ? '6' : String(1 + (Number(poster.dataset.poster) % 3));
    });
    posterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.posterSelect === String(index))));
  };
  posterButtons.forEach((button) => {
    button.addEventListener('click', () => selectPoster(button.dataset.posterSelect));
  });
  selectPoster(0);

  document.querySelectorAll('[data-accordion-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!expanded));
      trigger.nextElementSibling?.setAttribute('data-open', String(!expanded));
    });
  });

  const revealItems = document.querySelectorAll('.reveal, .image-reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelectorAll('[data-category]').forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });

    });
  });

  const builder = document.querySelector('[data-pricing-builder]');
  if (builder) {
    const categoryTabs = builder.querySelectorAll('[data-pricing-category]');
    const panels = builder.querySelectorAll('[data-builder-panel]');
    const emptyState = builder.querySelector('[data-builder-empty]');
    const result = builder.querySelector('[data-builder-result]');
    const priceOutput = builder.querySelector('[data-configured-price]');
    const nameOutput = builder.querySelector('[data-configured-name]');
    const summaryOutput = builder.querySelector('[data-configured-summary]');
    const inclusionsOutput = builder.querySelector('[data-configured-inclusions]');
    const exclusionsOutput = builder.querySelector('[data-configured-exclusions]');
    const contactLink = builder.querySelector('[data-configured-contact]');
    let activeCategory = null;

    const packageRules = {
      graphics: {
        'starter-logo': { name: 'Starter Logo', base: 35000, inclusions: ['2 logo directions', '2 revision rounds', 'PNG + vector files', '7–10 working days'], exclusions: 'No full brand guide, stationery or extensive rollout.' },
        'brand-identity': { name: 'Brand Identity', base: 90000, inclusions: ['3 logo directions', '2 revision rounds', 'Colour + typography system', 'Mini guide + social kit', '2–3 weeks'], exclusions: 'No packaging production, custom illustration or unlimited rollout assets.' },
        'full-brand': { name: 'Full Brand System', base: 200000, inclusions: ['3–4 creative directions', '3 revision rounds', 'Complete guidelines', 'Stationery + mock-ups', '3–4 weeks'], exclusions: 'No physical printing, packaging manufacture or ongoing monthly design.' },
        'single-flier': { name: 'Single Flier', base: 15000, inclusions: ['1 concept', '2 revision rounds', 'Print + social export', '3–5 working days'], exclusions: 'No copywriting, complex illustration or extra format variants.' },
        'campaign-pack': { name: 'Campaign Pack', base: 50000, inclusions: ['5–10 coordinated assets', '2 revision rounds', 'Print + social sizes', '7–14 working days'], exclusions: 'No ad management, photography or unlimited variations.' },
        'social-retainer': { name: 'Social Design Retainer', base: 80000, inclusions: ['Agreed monthly asset volume', '1 revision round per batch', 'Scheduled delivery', 'Priority support'], exclusions: 'No community management, paid ads or publishing.' }
      },
      web: {
        'landing-page': { name: 'Landing Page', base: 85000, inclusions: ['1 focused page', 'Responsive build', '2 revision rounds', 'Basic SEO structure', '2–3 weeks'], exclusions: 'No CMS, copywriting, custom integrations or extra pages.' },
        'business-site': { name: 'Business Website', base: 200000, inclusions: ['Up to 6 pages', 'CMS-ready structure', '2 revision rounds', 'Contact flow + handover', '3–5 weeks'], exclusions: 'No copywriting, e-commerce, complex integrations or third-party fees.' },
        'ecommerce': { name: 'E-commerce / Custom Web App', base: 450000, inclusions: ['Discovery + architecture', 'Custom functionality', '3 revision rounds', 'Testing + launch plan', '6–10 weeks'], exclusions: 'No payment-provider fees, platform subscriptions or ongoing support.' },
        'website-bundle': { name: 'Website + Brand Bundle', base: 280000, inclusions: ['Coordinated brand direction', 'Up to 6 website pages', 'Responsive build', 'Social profile kit', 'Shared launch system'], exclusions: 'No copywriting, packaging production or third-party platform fees.' }
      }
    };
    const graphicComplexity = { simple: 0, standard: 20000, advanced: 50000, bespoke: 90000 };
    const webComplexity = { simple: 0, standard: 35000, advanced: 90000, ecommerce: 180000 };
    const pageCosts = { 1: 0, 3: 25000, 6: 55000, 10: 95000, 12: 145000 };
    const formatPrice = (value) => `₦${Math.round(value).toLocaleString('en-NG')}`;

    const updateBuilder = () => {
      if (!activeCategory) return;
      const panel = builder.querySelector(`[data-builder-panel="${activeCategory}"]`);
      const packageKey = panel.querySelector('[data-package-select]').value;
      const complexityKey = panel.querySelector('[data-complexity-select]').value;
      const timelineKey = panel.querySelector('[data-timeline-select]').value;
      const rule = packageRules[activeCategory][packageKey];
      let price = rule.base;
      const summaryParts = [rule.name];

      if (activeCategory === 'graphics') {
        price += graphicComplexity[complexityKey];
        summaryParts.push(complexityKey === 'simple' ? 'Simple scope' : `${complexityKey[0].toUpperCase()}${complexityKey.slice(1)} scope`);
      } else {
        const pagesKey = panel.querySelector('[data-pages-select]').value;
        price += pageCosts[pagesKey] + webComplexity[complexityKey];
        price = Math.max(price, 85000);
        summaryParts.push(pagesKey === '1' ? '1 page' : `${pagesKey} pages`);
        summaryParts.push(`${complexityKey[0].toUpperCase()}${complexityKey.slice(1)} complexity`);
      }

      if (timelineKey === 'rush') {
        price += 30000;
        summaryParts.push('Rush delivery');
      }

      priceOutput.textContent = formatPrice(price);
      nameOutput.textContent = rule.name;
      summaryOutput.textContent = summaryParts.join(' · ');
      inclusionsOutput.innerHTML = rule.inclusions.map((item) => `<li>${item}</li>`).join('');
      exclusionsOutput.textContent = `Not included: ${rule.exclusions}`;
      const serviceSlug = activeCategory === 'web'
        ? 'website'
        : ['single-flier', 'campaign-pack', 'social-retainer'].includes(packageKey) ? 'graphics' : 'branding';
      contactLink.href = `contact.html?service=${serviceSlug}&package=${encodeURIComponent(packageKey)}&estimate=${price}&option=${encodeURIComponent(rule.name)}&pages=${activeCategory === 'web' ? panel.querySelector('[data-pages-select]').value : 'n/a'}&complexity=${complexityKey}&timeline=${timelineKey}`;
      result.hidden = false;
      result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    };

    categoryTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.dataset.pricingCategory;
        categoryTabs.forEach((item) => {
          const selected = item === tab;
          item.setAttribute('aria-selected', String(selected));
          item.tabIndex = selected ? 0 : -1;
        });
        panels.forEach((panel) => {
          panel.hidden = panel.dataset.builderPanel !== activeCategory;
        });
        emptyState.hidden = true;
        updateBuilder();
      });
      tab.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        const nextIndex = event.key === 'ArrowRight' ? (index + 1) % categoryTabs.length : (index - 1 + categoryTabs.length) % categoryTabs.length;
        categoryTabs[nextIndex].focus();
        categoryTabs[nextIndex].click();
      });
    });

    builder.querySelectorAll('select').forEach((select) => select.addEventListener('change', updateBuilder));
    builder.querySelector('[data-reset-builder]').addEventListener('click', () => {
      activeCategory = null;
      categoryTabs.forEach((tab) => tab.setAttribute('aria-selected', 'false'));
      panels.forEach((panel) => {
        panel.hidden = true;
      });
      emptyState.hidden = false;
      result.hidden = true;
      builder.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  const pricingCards = [...document.querySelectorAll('.pricing-card')];
  const pricingSelection = document.querySelector('[data-pricing-selection]');
  const priceEditor = document.querySelector('[data-price-editor]');
  const editPricesButton = document.querySelector('[data-edit-prices]');
  const lockPricingButton = document.querySelector('[data-lock-pricing]');
  const storageKey = 'trevs-pricing';
  let storedPricing = {};
  try {
    storedPricing = JSON.parse(localStorage.getItem(storageKey) || '{}');
  } catch {
    storedPricing = {};
  }
  let locked = Boolean(storedPricing.__locked);

  pricingCards.forEach((card, index) => {
    const name = card.querySelector('h3')?.textContent.trim() || `Package ${index + 1}`;
    const packageId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const category = card.closest('[data-pricing-panel]')?.dataset.pricingPanel === 'graphics' ? 'Graphic Design' : 'Web Development';
    const originalPriceElement = card.querySelector('.price');
    const priceElement = document.createElement('button');
    priceElement.type = 'button';
    priceElement.className = `${originalPriceElement.className} price-button`;
    priceElement.innerHTML = originalPriceElement.innerHTML;
    originalPriceElement.replaceWith(priceElement);
    const priceText = priceElement?.childNodes[0]?.textContent.trim() || '';
    const priceNumbers = [...priceText.matchAll(/(\d[\d,]*)/g)].map((match) => Number(match[1].replace(/,/g, '')));
    const numericPrice = priceNumbers[0] || 0;
    card.dataset.package = packageId;
    card.dataset.packageName = name;
    card.dataset.category = category;
    priceElement.dataset.price = storedPricing[packageId] || numericPrice;
    priceElement.classList.add('price-value');
    if (priceText.startsWith('At cost')) {
      priceElement.firstChild.textContent = 'At cost + management fee';
    } else if (priceNumbers.length > 1) {
      priceElement.firstChild.textContent = `₦${priceNumbers[0].toLocaleString('en-NG')}–₦${priceNumbers[1].toLocaleString('en-NG')}`;
    } else {
      priceElement.firstChild.textContent = `₦${Number(priceElement.dataset.price).toLocaleString('en-NG')}`;
    }

    const details = card.querySelector('details');
    const chooseButton = document.createElement('button');
    chooseButton.type = 'button';
    chooseButton.className = 'button button--primary';
    chooseButton.dataset.choosePackage = packageId;
    chooseButton.textContent = `Choose ${name}`;
    details?.querySelector('.pricing-detail')?.append(chooseButton);

    const selectPackage = () => {
      document.querySelector('[data-selected-name]').textContent = name;
      document.querySelector('[data-selected-category]').textContent = category;
      document.querySelector('[data-selected-price]').textContent = priceElement.firstChild.textContent.trim();
      pricingSelection.dataset.selectedPackage = packageId;
      pricingSelection.classList.add('is-visible');
      lockPricingButton.disabled = false;
      const serviceSlug = category === 'Graphic Design'
        ? (name.toLowerCase().includes('flier') || name.toLowerCase().includes('campaign') || name.toLowerCase().includes('social') ? 'graphics' : 'branding')
        : (name.toLowerCase().includes('care') || name.toLowerCase().includes('hosting') ? 'care' : 'website');
      const enquiryLink = pricingSelection.querySelector('a[href*="contact.html"]');
      const selectedPrice = Number(priceElement.dataset.price || numericPrice);
      enquiryLink.href = `contact.html?service=${serviceSlug}&package=${encodeURIComponent(packageId)}&estimate=${selectedPrice}&option=${encodeURIComponent(name)}`;
      pricingSelection.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center'
      });
    };

    priceElement.setAttribute('aria-label', `Choose ${name} for ${priceElement.firstChild.textContent.trim()}`);
    priceElement.addEventListener('click', selectPackage);
    chooseButton.addEventListener('click', selectPackage);

    card.querySelectorAll('a[href*="contact.html"]').forEach((link) => {
      const serviceSlug = category === 'Graphic Design'
        ? (name.toLowerCase().includes('flier') || name.toLowerCase().includes('campaign') || name.toLowerCase().includes('social') ? 'graphics' : 'branding')
        : (name.toLowerCase().includes('care') || name.toLowerCase().includes('hosting') ? 'care' : 'website');
      const selectedPrice = Number(priceElement.dataset.price || numericPrice);
      link.href = `contact.html?service=${serviceSlug}&package=${encodeURIComponent(packageId)}&estimate=${selectedPrice}&option=${encodeURIComponent(name)}`;
    });
  });

  editPricesButton?.addEventListener('click', () => {
    if (locked) return;
    priceEditor.innerHTML = '';
    pricingCards.forEach((card) => {
      const price = card.querySelector('[data-price]');
      const field = document.createElement('label');
      field.textContent = card.dataset.packageName;
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '0';
      input.step = '1000';
      input.value = price.dataset.price;
      input.dataset.package = card.dataset.package;
      field.append(input);
      priceEditor.append(field);
    });
    priceEditor.classList.toggle('is-visible');
  });

  priceEditor?.addEventListener('input', (event) => {
    if (!event.target.matches('input[data-package]')) return;
    const packageCard = document.querySelector(`[data-package="${event.target.dataset.package}"]`);
    const price = packageCard.querySelector('[data-price]');
    price.dataset.price = event.target.value;
    price.classList.remove('is-changing');
    void price.offsetWidth;
    price.classList.add('is-changing');
    price.firstChild.textContent = `₦${Number(event.target.value || 0).toLocaleString('en-NG')}`;
    packageCard.querySelectorAll('a[href*="contact.html"]').forEach((link) => {
      const url = new URL(link.href, window.location.href);
      url.searchParams.set('estimate', event.target.value || '0');
      link.href = url.pathname + url.search;
    });
  });

  lockPricingButton?.addEventListener('click', () => {
    const updates = { __locked: true };
    priceEditor.querySelectorAll('input[data-package]').forEach((input) => {
      updates[input.dataset.package] = input.value;
    });

    if (lockPricingButton) lockPricingButton.disabled = true;
    localStorage.setItem(storageKey, JSON.stringify(updates));
    locked = true;
    pricingSelection.classList.add('is-locked');
    lockPricingButton.textContent = 'Pricing locked';
    lockPricingButton.disabled = true;
    priceEditor.classList.remove('is-visible');
  });

  if (locked && pricingSelection && lockPricingButton) {
    pricingSelection?.classList.add('is-locked');
    lockPricingButton.textContent = 'Pricing locked';
    lockPricingButton.disabled = true;
  }

  const projectDialog = document.querySelector('[data-project-dialog]');
  document.querySelectorAll('[data-project]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const project = JSON.parse(trigger.dataset.project);
      projectDialog.querySelector('[data-project-image]').src = trigger.dataset.image;
      projectDialog.querySelector('[data-project-image]').alt = project.alt;
      projectDialog.querySelector('[data-project-title]').textContent = project.title;
      projectDialog.querySelector('[data-project-type]').textContent = project.type;
      projectDialog.querySelector('[data-project-brief]').textContent = project.brief;
      projectDialog.querySelector('[data-project-inspiration]').textContent = project.inspiration;
      projectDialog.querySelector('[data-project-output]').textContent = project.output;
      projectDialog.showModal();
    });
  });
  projectDialog?.querySelector('[data-dialog-close]')?.addEventListener('click', () => projectDialog.close());
  projectDialog?.addEventListener('click', (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });

  const homeEstimator = document.querySelector('[data-home-estimator]');
  if (homeEstimator) {
    const serviceSelect = homeEstimator.querySelector('#home-service');
    const pagesSelect = homeEstimator.querySelector('#home-pages');
    const complexitySelect = homeEstimator.querySelector('#home-complexity');
    const timelineSelect = homeEstimator.querySelector('#home-timeline');
    const promptInput = homeEstimator.querySelector('#home-prompt');
    const summary = homeEstimator.querySelector('[data-estimate-summary]');
    const baseOutput = homeEstimator.querySelector('[data-estimate-base]');
    const reasonOutput = homeEstimator.querySelector('[data-estimate-reason]');
    const optionsOutput = homeEstimator.querySelector('[data-estimate-options]');
    const contactLink = homeEstimator.querySelector('[data-estimate-contact]');
    const formatCurrency = (value) => `₦${Math.round(value).toLocaleString('en-NG')}`;
    const roundToThousand = (value) => Math.ceil(value / 1000) * 1000;

    const analysePrompt = (prompt, currentService) => {
      const text = prompt.toLowerCase();
      const findings = [];
      let service = currentService;
      let pages = Number(pagesSelect.value);
      let complexity = complexitySelect.value;

      if (/(ecommerce|e-commerce|online shop|checkout|payment|store)/.test(text)) {
        service = 'website';
        complexity = 'ecommerce';
        findings.push('commerce or payment flow');
      } else if (/(booking|appointment|calendar|reservation)/.test(text)) {
        complexity = complexity === 'ecommerce' ? complexity : 'advanced';
        findings.push('booking or scheduling');
      } else if (/(dashboard|portal|login|authentication|web app|database)/.test(text)) {
        complexity = complexity === 'ecommerce' ? complexity : 'advanced';
        findings.push('dashboard or account functionality');
      }

      if (/(\blogo\b|\bbrand identity\b|\bbranding\b)/.test(text) && !/(website|web site|landing page|ecommerce|shop)/.test(text)) {
        service = 'branding';
        findings.push('brand identity');
      } else if (/(\bflier\b|\bflyer\b|\bposter\b|\bsocial media\b|\bcampaign\b)/.test(text) && !/(website|web site|landing page)/.test(text)) {
        service = 'graphics';
        findings.push('campaign graphic');
      } else if (/(\bbrand\b|\blogo\b)/.test(text) && /(website|web site|landing page)/.test(text)) {
        service = 'bundle';
        findings.push('brand and website bundle');
      }

      const pageMatch = text.match(/(\d{1,2})\s*(?:pages?|screens?)/);
      if (pageMatch) {
        const detectedPages = Number(pageMatch[1]);
        pages = detectedPages <= 1 ? 1 : detectedPages <= 3 ? 3 : detectedPages <= 6 ? 6 : detectedPages <= 10 ? 10 : 12;
        findings.push(`${detectedPages} page${detectedPages === 1 ? '' : 's'} mentioned`);
      } else if (/(one page|single page|landing page)/.test(text)) {
        pages = 1;
        findings.push('single-page scope');
      }

      if (/(\bmotion\b|\banimation\b|\banimated\b)/.test(text)) {
        complexity = complexity === 'ecommerce' ? complexity : 'advanced';
        findings.push('motion or animation');
      }

      if (/(\benterprise\b|\bbespoke\b|\bcustom system\b)/.test(text)) {
        complexity = 'ecommerce';
        findings.push('bespoke system');
      }

      return { service, pages, complexity, findings };
    };

    const calculateBase = (service, pages, complexity, timeline) => {
      const pageCosts = { 1: 0, 3: 25000, 6: 55000, 10: 95000, 12: 145000 };
      const complexityCosts = { simple: 0, standard: 35000, advanced: 90000, ecommerce: 180000 };
      const rushCost = timeline === 'rush' ? 30000 : 0;
      let base;

      if (service === 'website') base = 85000 + pageCosts[pages] + complexityCosts[complexity] + rushCost;
      if (service === 'branding') base = 35000 + (complexity === 'advanced' ? 55000 : complexity === 'ecommerce' ? 90000 : complexity === 'standard' ? 25000 : 0) + rushCost;
      if (service === 'graphics') base = 10000 + (complexity === 'advanced' ? 40000 : complexity === 'ecommerce' ? 70000 : complexity === 'standard' ? 20000 : 0) + rushCost;
      if (service === 'bundle') base = 110000 + pageCosts[pages] + (complexity === 'advanced' ? 70000 : complexity === 'ecommerce' ? 150000 : complexity === 'standard' ? 30000 : 0) + rushCost;

      if (service === 'website' || service === 'bundle') base = Math.max(base, 85000);
      return roundToThousand(base);
    };

    const renderOptions = (base, service) => {
      const isWebsite = service === 'website' || service === 'bundle';
      const optionData = [
        { key: 'essential', label: 'Essential', factor: .82, note: 'A focused, affordable starting point.', benefits: ['Core scope only', 'One revision round', 'Standard delivery'] },
        { key: 'lean', label: 'Lean & focused', factor: .92, note: 'A little more polish without excess.', benefits: ['Core scope', 'Two revision rounds', 'Basic launch support'] },
        { key: 'recommended', label: 'Recommended', factor: 1, note: 'The strongest balance of scope and value.', benefits: ['Full agreed scope', 'Two revision rounds', 'SEO / handover basics'] },
        { key: 'premium', label: 'Premium', factor: 1.28, note: 'More polish, depth and launch support.', benefits: ['Expanded interactions', 'Three revision rounds', 'Priority handover'] }
      ];

      optionsOutput.innerHTML = optionData.map((option) => {
        const price = isWebsite ? Math.max(85000, roundToThousand(base * option.factor)) : roundToThousand(base * option.factor);
        return `<article class="estimate-option${option.key === 'recommended' ? ' is-recommended' : ''}">
          <span class="badge ${option.key === 'recommended' ? '' : 'badge--outline'}">${option.key === 'recommended' ? 'Best balance' : option.label}</span>
          <h3>${option.label}</h3>
          <strong class="option-price">${formatCurrency(price)}</strong>
          <p>${option.note}</p>
          <ul>${option.benefits.map((benefit) => `<li>${benefit}</li>`).join('')}</ul>
          <button class="button" type="button" data-select-estimate="${option.key}" data-price="${price}" data-service="${service}">Choose ${option.label}</button>
        </article>`;
      }).join('');
      optionsOutput.hidden = false;

      optionsOutput.querySelectorAll('[data-select-estimate]').forEach((button) => {
        button.addEventListener('click', () => {
          const selected = optionData.find((option) => option.key === button.dataset.selectEstimate);
          const selectedPrice = Number(button.dataset.price);
          optionsOutput.querySelectorAll('[data-select-estimate]').forEach((item) => {
            item.textContent = item === button ? 'Selected ✓' : `Choose ${optionData.find((option) => option.key === item.dataset.selectEstimate).label}`;
          });
          contactLink.href = `contact.html?service=${encodeURIComponent(button.dataset.service)}&estimate=${selectedPrice}&option=${encodeURIComponent(selected.label)}`;
          contactLink.hidden = false;
          localStorage.setItem('trevs-home-estimate', JSON.stringify({
            service: button.dataset.service,
            option: selected.label,
            price: selectedPrice,
            pages: pagesSelect.value,
            complexity: complexitySelect.value
          }));
        });
      });
    };

    homeEstimator.querySelector('[data-analyse-brief]').addEventListener('click', () => {
      const prompt = promptInput.value.trim();
      const analysed = analysePrompt(prompt, serviceSelect.value);
      const base = calculateBase(analysed.service, analysed.pages, analysed.complexity, timelineSelect.value);
      const serviceLabel = { website: 'Website development', branding: 'Brand identity', graphics: 'Campaign graphics', bundle: 'Website + brand bundle' }[analysed.service];
      const reasonParts = [`${serviceLabel}`, `${analysed.pages === 1 ? '1 page' : `${analysed.pages} pages`}`, `${analysed.complexity} complexity`];
      if (analysed.findings.length) reasonParts.push(`brief signals: ${analysed.findings.join(', ')}`);
      if (timelineSelect.value === 'rush') reasonParts.push('rush delivery');

      baseOutput.textContent = formatCurrency(base);
      reasonOutput.textContent = reasonParts.join(' · ');
      summary.hidden = false;
      contactLink.hidden = true;
      renderOptions(base, analysed.service);
      summary.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    });

    homeEstimator.querySelector('[data-reset-estimate]').addEventListener('click', () => {
      promptInput.value = '';
      summary.hidden = true;
      optionsOutput.hidden = true;
      optionsOutput.innerHTML = '';
      contactLink.hidden = true;
    });
  }

  const enquiryForm = document.querySelector('[data-enquiry-form]');
  if (enquiryForm) {
    const params = new URLSearchParams(window.location.search);
    let selectedEstimate = null;
    try {
      selectedEstimate = JSON.parse(localStorage.getItem('trevs-home-estimate') || 'null');
    } catch {
      selectedEstimate = null;
    }
    const serviceMap = {
      website: 'Website design',
      branding: 'Logo and brand identity',
      graphics: 'Flier / poster / social media',
      care: 'Website care',
      bundle: 'Not sure yet'
    };
    const serviceValue = params.get('service') || selectedEstimate?.service;
    const serviceField = enquiryForm.querySelector('[name="service"]');
    if (serviceValue && serviceMap[serviceValue] && serviceField) {
      serviceField.value = serviceMap[serviceValue];
    }
    const estimatePrice = params.get('estimate') || selectedEstimate?.price;
    const estimateOption = params.get('option') || selectedEstimate?.option;
    const packageName = params.get('package');
    const pageCount = params.get('pages');
    const complexity = params.get('complexity');
    const timeline = params.get('timeline');
    if (estimatePrice) {
      const context = document.querySelector('[data-estimate-context]');
      if (context) {
        context.hidden = false;
        context.querySelector('[data-estimate-context-price]').textContent = `₦${Number(estimatePrice).toLocaleString('en-NG')}`;
        context.querySelector('[data-estimate-context-option]').textContent = estimateOption || 'Selected option';
        const details = context.querySelector('[data-estimate-context-details]');
        if (details) {
          const detailParts = [];
          if (pageCount && pageCount !== 'n/a') detailParts.push(pageCount === '1' ? '1 page' : `${pageCount} pages`);
          if (complexity) detailParts.push(`${complexity} complexity`);
          if (timeline) detailParts.push(timeline === 'rush' ? 'rush delivery' : 'normal delivery');
          details.textContent = detailParts.join(' · ');
        }
      }
      const estimateInput = document.createElement('input');
      estimateInput.type = 'hidden';
      estimateInput.name = 'selected_estimate';
      estimateInput.value = `${estimateOption || 'Selected option'} — ₦${Number(estimatePrice).toLocaleString('en-NG')}`;
      enquiryForm.append(estimateInput);
      if (packageName) {
        const packageInput = document.createElement('input');
        packageInput.type = 'hidden';
        packageInput.name = 'selected_package';
        packageInput.value = packageName;
        enquiryForm.append(packageInput);
      }
    }
  }

  const estimator = document.querySelector('[data-estimator]');
  if (estimator) {
    const service = estimator.querySelector('[name="service"]');
    const scope = estimator.querySelector('[name="scope"]');
    const complexity = estimator.querySelector('[name="complexity"]');
    const currency = estimator.querySelector('[name="currency"]');
    const output = estimator.querySelector('[data-estimate]');
    const ranges = {
      logo: { low: 35000, high: 90000 },
      graphics: { low: 10000, high: 50000 },
      website: { low: 80000, high: 200000 },
      ecommerce: { low: 450000, high: 650000 }
    };
    const format = (value, selectedCurrency) => {
      if (selectedCurrency === 'USD') return `$${Math.round(value / 1500).toLocaleString('en-US')}`;
      return `₦${Math.round(value).toLocaleString('en-NG')}`;
    };
    const update = () => {
      const base = ranges[service.value];
      const scopeFactor = Number(scope.value);
      const complexityFactor = Number(complexity.value);
      const low = base.low * scopeFactor * complexityFactor;
      const high = base.high * scopeFactor * complexityFactor;
      output.textContent = `${format(low, currency.value)} – ${format(high, currency.value)}`;
      estimator.querySelector('[data-estimate-note]').textContent = 'Indicative range. Your final proposal is confirmed after a short discovery call.';
    };
    estimator.querySelectorAll('select, input').forEach((field) => field.addEventListener('change', update));
    update();
  }

  document.querySelectorAll('[data-before-after]').forEach((slider) => {
    const after = slider.querySelector('.before-after__after');
    const handle = slider.querySelector('.before-after__handle');
    const input = slider.querySelector('input');
    const update = () => {
      const value = `${input.value}%`;
      after.style.width = value;
      handle.style.left = value;
    };
    input.addEventListener('input', update);
    update();
  });

  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
