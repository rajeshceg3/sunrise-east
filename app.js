(function(){
  var D = window.SUNRISE || [];
  var AZ_MIN = 52, AZ_MAX = 128;           // the arc the sky shows
  var CX = 195, CY = 232, R = 176;         // horizon arc: centre and radius in viewBox units
  var svg = document.getElementById('sky');
  var marksG = document.getElementById('marks'), mineG = document.getElementById('mine');
  var eastLine = document.getElementById('eastLine'), eastLabel = document.getElementById('eastLabel');
  var sun = document.getElementById('sun'), arcHint = document.getElementById('arcHint');
  var head = document.getElementById('head'), say = document.getElementById('say');
  var act = document.getElementById('act'), again = document.getElementById('again');
  var sliderWrap = document.getElementById('sliderWrap'), dayInput = document.getElementById('day');
  var dayLabel = document.getElementById('dayLabel');
  var state = {phase:'tap', mine:null, day:1, marked:[]};

  function xFor(az){ return CX + R * Math.sin((az - 90) * Math.PI/180); }
  function yFor(az){ return CY - R * Math.cos((az - 90) * Math.PI/180); }
  function place(el, az){ el.setAttribute('cx', xFor(az).toFixed(1)); el.setAttribute('cy', yFor(az).toFixed(1)); }

  function dot(az, cls, r){
    var c = document.createElementNS('http://www.w3.org/2000/svg','circle');
    place(c, az); c.setAttribute('r', r || 3.2);
    c.setAttribute('fill', cls); c.setAttribute('opacity','0.92');
    return c;
  }

  function drawMine(){
    mineG.textContent = '';
    if(state.mine === null) return;
    var c = dot(state.mine, '#7fd1ff', 6);
    c.setAttribute('stroke','#eef7ff'); c.setAttribute('stroke-width','1.5');
    mineG.appendChild(c);
    var t = document.createElementNS('http://www.w3.org/2000/svg','text');
    place(t, state.mine); t.setAttribute('y', String(+t.getAttribute('cy') - 12));
    t.setAttribute('text-anchor','middle'); t.setAttribute('fill','#9fdcff'); t.setAttribute('font-size','14');
    t.textContent = 'yours';
    mineG.appendChild(t);
  }

  function drawYear(){
    marksG.textContent = '';
    state.marked.forEach(function(i){ marksG.appendChild(dot(D[i][1], '#ffd479', 2.6)); });
  }

  function setSun(i){
    var az = D[i][1];
    place(sun, az); sun.setAttribute('opacity','0.95');
  }

  svg.addEventListener('click', function(e){
    if(state.phase !== 'tap') return;
    var box = svg.getBoundingClientRect();
    var px = (e.clientX - box.left) / box.width * 390;
    var py = (e.clientY - box.top) / box.height * 300;
    var dx = px - CX, dy = CY - py;
    var az = 90 + Math.atan2(dx, dy) * 180/Math.PI;
    if(az < AZ_MIN || az > AZ_MAX || py > 240) return;
    state.mine = Math.round(az * 10) / 10;
    drawMine();
    act.hidden = false;
    arcHint.setAttribute('opacity','0');
    say.textContent = 'That is your mark. Now let the year put its own marks on the same sky, one day at a time.';
  });

  act.addEventListener('click', function(){
    if(state.phase === 'tap'){
      state.phase = 'year';
      head.textContent = 'Now mark the rest of the year';
      say.textContent = 'Drag the day. Every day you pass leaves a mark where the sun came up that morning.';
      act.hidden = true; sliderWrap.hidden = false; again.hidden = false;
      state.day = 1; dayInput.value = '1'; step();
      return;
    }
  });

  function step(){
    var i = state.day - 1;
    if(state.marked.indexOf(i) === -1) state.marked.push(i);
    setSun(i);
    dayLabel.textContent = D[i][0] + '   sunrise ' + D[i][2];
    drawYear();
    if(state.day >= 365){
      eastLine.setAttribute('opacity','0.85'); eastLabel.setAttribute('opacity','0.9');
      var onLine = state.marked.filter(function(k){ return Math.abs(D[k][1] - 90) < 0.6; });
      onLine.forEach(function(k){
        var c = dot(D[k][1], '#ffffff', 5.2);
        c.setAttribute('stroke','#8d7ad6'); c.setAttribute('stroke-width','1.4');
        marksG.appendChild(c);
      });
      head.textContent = 'The marks made a band';
      say.textContent = 'It swept north, came back, and only ' + onLine.length + ' mornings sat on the east line you can see: ' +
        onLine.map(function(k){ return D[k][0].slice(5).replace('-','/'); }).join(' and ') + '. Your own mark is still there.';
      sliderWrap.hidden = true;
    }
  }

  dayInput.addEventListener('input', function(){
    var v = parseInt(dayInput.value, 10) || 1;
    var from = state.day, to = v;
    if(to > from && to - from > 1){
      for(var k = from + 1; k <= to; k++){ state.day = k; state.marked.indexOf(k-1) === -1 && state.marked.push(k-1); }
      state.day = to;
    }
    state.day = to;
    if(state.marked.indexOf(to-1) === -1) state.marked.push(to-1);
    setSun(to-1); drawYear();
    dayLabel.textContent = D[to-1][0] + '   sunrise ' + D[to-1][2];
    if(to >= 365) step();
  });

  again.addEventListener('click', function(){ location.reload(); });
  act.hidden = true;
})();
