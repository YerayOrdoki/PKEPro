var MEMORIAK = [
  {
    izenburua: 'Adibidea: web-aplikazio irisgarria',
    espezialitatea: 'Software Ingeniaritza',
    saila: 'Lengoaia eta Sistema Informatikoak',
    ikasturtea: '2022-2023',
    url: 'https://addi.ehu.eus/handle/10810/13137?locale-attribute=eu'
  },
  {
    izenburua: 'Adibidea: datuen analisia eta bistaratzea',
    espezialitatea: 'Konputazioa',
    saila: 'Konputazio Zientziak eta Adimen Artifiziala',
    ikasturtea: '2023-2024',
    url: 'https://addi.ehu.eus/handle/10810/13137?locale-attribute=eu'
  },
  {
    izenburua: 'Adibidea: gailu txertatuen sistema',
    espezialitatea: 'Konputagailuen Ingeniaritza',
    saila: 'Konputagailuen Arkitektura eta Teknologia',
    ikasturtea: '2023-2024',
    url: 'https://addi.ehu.eus/handle/10810/13137?locale-attribute=eu'
  },
  {
    izenburua: 'Adibidea: software-proiektu baten diseinua',
    espezialitatea: 'Software Ingeniaritza',
    saila: 'Lengoaia eta Sistema Informatikoak',
    ikasturtea: '2024-2025',
    url: 'https://addi.ehu.eus/handle/10810/13137?locale-attribute=eu'
  }
];

document.addEventListener('DOMContentLoaded', function () {
  var espezialitatea = document.getElementById('espezialitateIragazkia');
  var ikasturtea = document.getElementById('ikasturteIragazkia');
  var saila = document.getElementById('sailIragazkia');
  var emaitzak = document.getElementById('memoriaEmaitzak');
  var taula = document.getElementById('memoriaTaula');
  var garbitu = document.getElementById('iragazkiakGarbitu');

  function aukerakBete(select, gakoa) {
    var balioak = [];
    MEMORIAK.forEach(function (memoria) {
      if (balioak.indexOf(memoria[gakoa]) === -1) balioak.push(memoria[gakoa]);
    });
    balioak.sort();
    balioak.forEach(function (balioa) {
      var aukera = document.createElement('option');
      aukera.value = balioa;
      aukera.textContent = balioa;
      select.appendChild(aukera);
    });
  }

  function errenkadaGehitu(memoria) {
    var errenkada = document.createElement('tr');
    [memoria.izenburua, memoria.espezialitatea, memoria.saila, memoria.ikasturtea].forEach(function (testua) {
      var gelaxka = document.createElement('td');
      gelaxka.textContent = testua;
      errenkada.appendChild(gelaxka);
    });
    var estekaGelaxka = document.createElement('td');
    var esteka = document.createElement('a');
    esteka.href = memoria.url;
    esteka.textContent = 'Ireki ADDIn (kanpoko webgunea)';
    esteka.setAttribute('rel', 'noopener');
    esteka.target = '_blank';
    esteka.setAttribute('aria-label', memoria.izenburua + ' (kanpoko webgunea, leiho berrian irekitzen da)');
    estekaGelaxka.appendChild(esteka);
    errenkada.appendChild(estekaGelaxka);
    taula.appendChild(errenkada);
  }

  function taulaEguneratu() {
    var iragazitakoak = MEMORIAK.filter(function (memoria) {
      return (!espezialitatea.value || memoria.espezialitatea === espezialitatea.value) &&
        (!ikasturtea.value || memoria.ikasturtea === ikasturtea.value) &&
        (!saila.value || memoria.saila === saila.value);
    });
    taula.textContent = '';
    iragazitakoak.forEach(errenkadaGehitu);
    emaitzak.textContent = iragazitakoak.length + (iragazitakoak.length === 1 ? ' memoria aurkitu da.' : ' memoria aurkitu dira.');
  }

  aukerakBete(espezialitatea, 'espezialitatea');
  aukerakBete(ikasturtea, 'ikasturtea');
  aukerakBete(saila, 'saila');
  [espezialitatea, ikasturtea, saila].forEach(function (select) {
    select.addEventListener('change', taulaEguneratu);
  });
  garbitu.addEventListener('click', function () {
    espezialitatea.value = '';
    ikasturtea.value = '';
    saila.value = '';
    taulaEguneratu();
  });
  taulaEguneratu();
});
