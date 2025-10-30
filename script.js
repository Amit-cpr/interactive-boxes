  const cards = Array.from(document.querySelectorAll('.card'));
  const totalEl = document.getElementById('total');

  function closeAll(){
    cards.forEach(c=>{
      c.classList.remove('active');
      c.setAttribute('aria-expanded','false');
      const details = c.querySelector('.details');
      if(details) details.setAttribute('aria-hidden','true');
    });
    updateTotal();
  }

  function openCard(card){
    closeAll();
    card.classList.add('active');
    card.setAttribute('aria-expanded','true');
    const details = card.querySelector('.details');
    if(details) details.setAttribute('aria-hidden','false');
    updateTotal();
  }

  function updateTotal(){
    const active = document.querySelector('.card.active');
    if(active){
      totalEl.textContent = `$${parseFloat(active.dataset.price).toFixed(2)} USD`;
    } else {
      totalEl.textContent = `$0.00 USD`;
    }
  }

  // click handler on card
  cards.forEach(card=>{
    card.addEventListener('click', function(e){
      if(e.target && (e.target.tagName === 'SELECT' || e.target.closest('select'))) {
        return;
      }
      if(card.classList.contains('active')) {
        closeAll();
      } else {
        openCard(card);
      }
    });

    card.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });

    card.querySelectorAll('select').forEach(s=>{
      s.addEventListener('click', (ev) => ev.stopPropagation());
      s.addEventListener('mousedown', (ev) => ev.stopPropagation());
    });
  });

  openCard(document.getElementById('c2'));
