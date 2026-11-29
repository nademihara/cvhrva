const projectCategories = {
  'IT Network': {
    Mikrotik: ['Routing', 'Firewall', 'VLAN'],
    Cisco: ['OSPF', 'Switching', 'ACL'],
    GNS3: ['Lab Topologi'],
    CPT: ['Simulasi Jaringan'],
    Lainnya: ['Linux Server'],
  },
  Desain: {
    'Adobe Illustrator': ['Vector', 'Logo'],
    Canva: ['Poster', 'Feed'],
    Affinity: ['Layout'],
  },
  Programming: {
    'Web App': ['Frontend', 'Fullstack'],
    IoT: ['ESP32'],
    Automation: ['Script'],
    'Native App': ['Desktop'],
    'Low Level App': ['CLI / System'],
    'Mobile App': ['Android'],
    Lainnya: ['Eksperimen'],
  },
  Utility: {
    'Project Tambahan': ['Tools'],
  },
};

const grid = document.getElementById('project-grid');
if (grid) {
  const cards = [...grid.querySelectorAll('.project-item')];
  const rows = {
    category: document.getElementById('filter-category'),
    sub: document.getElementById('filter-sub'),
    micro: document.getElementById('filter-micro'),
  };
  const heading = document.getElementById('project-heading');
  const count = document.getElementById('project-count');
  const empty = document.getElementById('project-empty');
  let category = 'Semua';
  let sub = 'Semua';
  let micro = 'Semua';

  const renderRow = (row, values, active, pick) => {
    row.replaceChildren(...values.map(value => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = value === active ? 'filter-btn active' : 'filter-btn';
      btn.textContent = value;
      btn.addEventListener('click', pick(value));
      return btn;
    }));
    row.hidden = values.length === 0;
  };

  const render = () => {
    const subs = category === 'Semua' ? [] : ['Semua', ...Object.keys(projectCategories[category] ?? {})];
    const micros = category === 'Semua' || sub === 'Semua' ? [] : ['Semua', ...new Set([
      ...(projectCategories[category]?.[sub] ?? []),
      ...cards.filter(c => c.dataset.category === category && c.dataset.sub === sub)
        .map(c => c.dataset.micro).filter(Boolean),
    ])];

    renderRow(rows.category, ['Semua', ...Object.keys(projectCategories)], category, value => () => {
      category = value;
      sub = micro = 'Semua';
      render();
    });
    renderRow(rows.sub, subs, sub, value => () => {
      sub = value;
      micro = 'Semua';
      render();
    });
    renderRow(rows.micro, micros, micro, value => () => {
      micro = value;
      render();
    });

    let visible = 0;
    cards.forEach(card => {
      const show = (category === 'Semua' || card.dataset.category === category)
        && (sub === 'Semua' || card.dataset.sub === sub)
        && (micro === 'Semua' || card.dataset.micro === micro);
      card.hidden = !show;
      if (show) visible++;
    });
    heading.innerHTML = `<em>${category === 'Semua' ? 'Semua Project' : category}</em>${sub !== 'Semua' ? ` — ${sub}` : ''}${micro !== 'Semua' ? ` / ${micro}` : ''}`;
    count.textContent = `${visible} item — klik gambar untuk perbesar`;
    empty.hidden = visible > 0;
  };

  render();
}
