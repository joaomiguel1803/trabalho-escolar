document.getElementById('btnCor').addEventListener('click', function () {
  document.getElementById('caixaTexto').style.color = 'red';
});

document.getElementById('btnAlerta').addEventListener('click', function () {
  alert('Você clicou no botão de alerta!');
});

document.getElementById('btnEsconder').addEventListener('click', function () {
  document.getElementById('caixaTexto').style.display = 'none';
});

document.getElementById('btnMostrar').addEventListener('click', function () {
  document.getElementById('caixaTexto').style.display = 'block';
});
