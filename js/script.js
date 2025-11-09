document.addEventListener('DOMContentLoaded', () => {
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const entradaSelect = document.getElementById('entradaSelect');
  const salaSelect = document.getElementById('salaSelect');
  const stepSala = document.getElementById('step-sala');
  const videoContainer = document.getElementById('video-container');

  function toggleTheme() {
    body.classList.toggle('dark-mode');
    const isDarkMode = body.classList.contains('dark-mode');
    themeToggle.textContent = isDarkMode ? '☀' : '☾';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀';
  }

  themeToggle.addEventListener('click', toggleTheme);

  const videos = {
    'bloco-a': {
      'entrada-principal': {
        'Entrada': 'https://www.youtube.com/embed/DA89ncIaxBw', 
        'A-201 a A-210': 'https://www.youtube.com/embed/rVzf2ra9LTM',
        'A-211 a A-220': 'https://www.youtube.com/embed/uc1moBsm6Dk',
        'A-301 a A-310': 'https://www.youtube.com/embed/BZjfoLdAkg8',
        'A-311 a A-320': 'https://www.youtube.com/embed/TnRDxExugXA',
        'A-401 a A-410': 'https://www.youtube.com/embed/pCyOSpwVuDM',
        'A-411 a A-416': 'https://www.youtube.com/embed/3fiHAggdOtk',
      },
      'entrada-estacionamento': {
        'Entrada': 'https://www.youtube.com/embed/jvhcc-92esg', 
        'A-201 a A-210': 'https://www.youtube.com/embed/rVzf2ra9LTM',
        'A-211 a A-220': 'https://www.youtube.com/embed/uc1moBsm6Dk',
        'A-301 a A-310': 'https://www.youtube.com/embed/BZjfoLdAkg8',
        'A-311 a A-320': 'https://www.youtube.com/embed/TnRDxExugXA',
        'A-401 a A-410': 'https://www.youtube.com/embed/pCyOSpwVuDM',
        'A-411 a A-416': 'https://www.youtube.com/embed/3fiHAggdOtk',
      },
    },
    'bloco-b': {
      'entrada-principal': {
        'Entrada': 'https://www.youtube.com/embed/Fuulsw8QzQw', 
        'B-105 a B-111': 'https://www.youtube.com/embed/d3z5wGfSJCs',
        'B-221 a B-225': 'https://www.youtube.com/embed/gyNj_lbDYg8',
      },
      'entrada-estacionamento': {
        'Entrada': 'https://www.youtube.com/embed/bXYJWSfgKZ8', 
        'B-105 a B-111': 'https://www.youtube.com/embed/d3z5wGfSJCs',
        'B-221 a B-225': 'https://www.youtube.com/embed/gyNj_lbDYg8',
      },
    }
  };

  const page = location.pathname.includes('bloco-b') ? 'bloco-b' : 'bloco-a';

  if (entradaSelect) {
    entradaSelect.addEventListener('change', () => {
      const entrada = entradaSelect.value;
      videoContainer.innerHTML = ''; 

      if (!entrada) {
        stepSala.style.display = 'none';
        return;
      }

      const entradaVideoLink = videos[page][entrada]['Entrada'];
      if (entradaVideoLink) {
          videoContainer.innerHTML = `<iframe src="${entradaVideoLink}" frameborder="0" allowfullscreen></iframe>`;
      } else {
          videoContainer.innerHTML = '<p style="color:red;">Vídeo de rota de entrada não encontrado.</p>';
      }

      const todasSalas = Object.keys(videos[page][entrada]);
      salaSelect.innerHTML = '<option value="">Selecione a sala...</option>';
      
      todasSalas.forEach(sala => {
        if (sala !== 'Entrada') { 
          const option = document.createElement('option');
          option.value = sala;
          option.textContent = sala;
          salaSelect.appendChild(option);
        }
      });

      stepSala.style.display = 'block';
    });
  }
  if (salaSelect) {
    salaSelect.addEventListener('change', () => {
      const entrada = entradaSelect.value;
      const sala = salaSelect.value;
      videoContainer.innerHTML = ''; 

      if (videos[page][entrada] && videos[page][entrada][sala]) {
        const link = videos[page][entrada][sala];
        videoContainer.innerHTML = `<iframe src="${link}" frameborder="0" allowfullscreen></iframe>`;
      } else {
        const entradaVideoLink = videos[page][entrada]['Entrada'];
        if (entradaVideoLink) {
          videoContainer.innerHTML = `<iframe src="${entradaVideoLink}" frameborder="0" allowfullscreen></iframe>`;
        } else {
          videoContainer.innerHTML = '<p style="color:red;">Vídeo não encontrado.</p>';
        }
      }
    });
  }
});

