// ===== FETCH MANAGER =====
const FetchManager = {
  async buscarTexto(url) {
    const resposta = await fetch(url);
    if (!resposta.ok) {
      throw new Error(`Falha ao buscar ${url} (HTTP ${resposta.status})`);
    }
    return resposta.text();
  },

  async injetarHTML(url, seletorDestino) {
    const destino = document.querySelector(seletorDestino);
    if (!destino) return false;

    try {
      destino.innerHTML = await this.buscarTexto(url);
      return true;
    } catch (erro) {
      console.warn(`FetchManager: ${erro.message}`);
      return false;
    }
  }
};

// Destaca automaticamente o link ativo no menu conforme a página atual
function marcarLinkAtivo() {
  const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar .nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === paginaAtual) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  marcarLinkAtivo();
});

// ===== VALIDAÇÃO + SUBMIT (Quando #formCadastro existir) =====
(() => {
  'use strict';

  const form = document.getElementById('formCadastro');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    const email = document.getElementById('email');
    const cpf = document.getElementById('CPF');

    let valido = true;

    if (email && typeof validarEmail === 'function') {
      if (!validarEmail(email.value)) {
        email.classList.add('is-invalid');
        valido = false;
      } else {
        email.classList.remove('is-invalid');
      }
    }

    if (cpf && typeof validarCPF === 'function') {
      if (!validarCPF(cpf.value)) {
        cpf.classList.add('is-invalid');
        valido = false;
      } else {
        cpf.classList.remove('is-invalid');
      }
    }

    if (!form.checkValidity() || !valido) {
      event.preventDefault();
      event.stopPropagation();
    } else {
      event.preventDefault();

      const cliente = {
        nome: document.getElementById('nome')?.value || '',
        email: email?.value || '',
        cpf: cpf?.value || '',
        telefone: document.getElementById('telefone')?.value || '',
        setor: document.getElementById('setor')?.value || '',
        observacoes: document.getElementById('observacoes')?.value || ''
      };

      const clientes = JSON.parse(localStorage.getItem('clientes')) || [];
      clientes.push(cliente);
      localStorage.setItem('clientes', JSON.stringify(clientes));

      const modalEl = document.getElementById('modalSucesso');
      if (modalEl && typeof bootstrap !== 'undefined') {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }

      form.reset();
      form.classList.remove('was-validated');
    }

    form.classList.add('was-validated');
  });
})();

// ===== MÁSCARA TELEFONE =====
const campoTelefone = document.getElementById('telefone');
if (campoTelefone) {
  campoTelefone.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g, '');

    if (valor.length > 10) {
      valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    } else {
      valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    }

    e.target.value = valor;
  });
}

// ===== MÁSCARA CPF =====
const campoCPF = document.getElementById('CPF');
if (campoCPF) {
  campoCPF.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g, '');

    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d)/, '$1.$2');
    valor = valor.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    e.target.value = valor;
  });
}
