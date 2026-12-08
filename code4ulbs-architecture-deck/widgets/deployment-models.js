(function () {
  const { h } = U;
  const V = {
    vm: { label: 'VM dedicat', dot: 'vm', steps: [['Push pe main', 'Cod aprobat în repository'], ['GitHub Actions', 'Teste și workflow'], ['Runner self-hosted', 'Actualizează codul și rulează migrări'], ['VM ULBS', 'Nginx / systemd publică versiunea']] },
    coolify: { label: 'Coolify / Docker', dot: 'coolify', steps: [['Pull request', 'Schimbare propusă'], ['CI', 'Teste și imagine Docker'], ['Coolify', 'Aplică Docker Compose'], ['staging.ulbsibiu.ro', 'Frontend expus pentru verificare']] },
    mobile: { label: 'Distribuție mobilă', dot: 'mobile', steps: [['Versiune aprobată', 'Modificări ajunse în main'], ['EAS Build', 'Construiește Android și iOS'], ['Publicare manuală', 'Verificare release'], ['Store-uri', 'Google Play și App Store']] }
  };
  Deck.register('deployment-models', (node) => {
    let key = 'vm';
    const buttons = h('div', { class: 'deploy-views' });
    const lane = h('div', { class: 'deploy-lane' });
    const note = h('div', { class: 'answer', style: { '--chip': 'var(--purple)' } });
    function draw() {
      const v = V[key];
      buttons.replaceChildren(...Object.entries(V).map(([k, x]) => h('button', { class: k === key ? 'on' : '', type: 'button', 'data-tip': 'Arată acest model de deployment.', onclick: () => { key = k; draw(); } }, x.label)));
      lane.replaceChildren(...v.steps.map(([t, d], i) => h('div', { class: 'deploy-step' }, h('span', { class: 'deploy-number' }, String(i + 1).padStart(2, '0')), h('strong', {}, t), h('span', { class: 'deploy-description' }, d))));
      note.replaceChildren(h('b', {}, v.label + ' · '), key === 'vm' ? 'Folosit de exemplu pentru ULBS Connect și partea de producție a Gradis/Plata cu ora.' : key === 'coolify' ? 'Folosit pentru staging la Gradis, Plata cu ora și pentru mediile Docker/Coolify ale mai multor produse.' : 'ULBS Connect folosește EAS; distribuția în magazine este declanșată manual.');
    }
    node.append(h('div', { class: 'flexcol grow', style: { gap: '12px' } }, buttons, lane, note));
    draw();
  });
})();
