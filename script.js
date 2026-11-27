// JavaScript for interactivity across all portfolio pages

// Wait for DOM to load before executing
document.addEventListener('DOMContentLoaded', () => {
  // Theme toggle functionality for dark/light mode
  // Light is the default, dark mode is the option
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    // Remember the last choice between pages
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-mode');
    }
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? 'Light' : 'Dark';

    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      themeToggle.textContent = isDark ? 'Light' : 'Dark';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  // Scroll-triggered animations for sections
  const sections = document.querySelectorAll('.section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // Add visible class for fade-in
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(section => {
    section.classList.add('fade');
    observer.observe(section);
  });

  // Project data for projects.html (and the featured list on index.html)
  // status can be: 'Prototype', 'In progress', 'To be completed', 'Completed', 'Failed'
  // Images are left out for now, each card shows an empty spot until I add one
  // To add one later: image: 'Media/your-file.jpg'
  const projects = [
    // Technical project: Capstone, Meaning Atlas
    {
      title: 'Meaning Atlas (Capstone)',
      description: 'A word web and survey looking at how culturally specific expressions change meaning when they move across languages.',
      link: 'capstone.html',
      category: 'technical',
      status: 'In progress',
      featured: true
    },
    // Technical project: Maglev train for Machine Lab
    {
      title: 'Maglev Train',
      description: 'A small maglev train controlled with an electromagnet and Arduino, built as my Machine Lab final project.',
      link: 'https://github.com/Darkstone007/MachineLab#may-5',
      category: 'technical',
      status: 'Prototype',
      featured: true
    },
    // Technical project: PCB making, 3D modelling and printing
    {
      title: 'PCB Making, 3D Modelling and Printing',
      description: 'Designing a custom Arduino PCB and modelling and printing the parts around it.',
      link: 'https://github.com/Darkstone007/MachineLab',
      category: 'technical',
      status: 'Completed',
      featured: true
    },
    // Creative project: Gumdrop Card
    {
      title: 'Gumdrop Card',
      description: 'Description will be added later.',
      category: 'creative',
      status: 'Completed'
    },
    // Creative project: Collaborative digital comic
    {
      title: 'Digital Comic (Dilemma)',
      description: 'A digital comic made in collaboration, mixing drawing, writing and web.',
      preview: 'https://iam-agyenim.github.io/Comic/',
      link: 'https://github.com/iam-agyenim/Comic',
      category: 'creative',
      status: 'Completed'
    },
    // Creative project: Poetry collection
    {
      title: 'Poetry from the Soul',
      description: 'A collection of my own poems on culture and identity.',
      link: 'https://www.tumblr.com/communities/nocturnus-poetry-from-the-soul',
      category: 'creative',
      status: 'Completed'
    },
    // Technical project: Playable game demo
    {
      title: 'Eden',
      description: 'A playable demo set on Eden, seven continents and a combat system I am still building out.',
      preview: 'https://darkstone007.github.io/eden/',
      link: 'https://github.com/Darkstone007/eden',
      category: 'technical',
      status: 'Prototype'
    },
    // Technical project: Unity-based 2D platformer
    {
      title: 'Intro to Computer Science Game',
      description: 'A 2D platformer built with Unity and C# for an NYUAD course.',
      link: 'https://github.com/Darkstone007/IntroToCsGame',
      category: 'technical',
      status: 'Completed'
    },
    // Technical project: Arduino-based interactive installation
    {
      title: 'Physical Computing',
      description: 'An interactive LED installation using Arduino.',
      link: 'https://intro.nyuadim.com/2025/05/09/finial-project/',
      category: 'technical',
      status: 'Completed'
    },
    // Technical project: Interactive media webpage
    {
      title: 'Interactive Media',
      description: 'An interactive webpage built with HTML, CSS and JavaScript.',
      preview: 'https://darkstone007.github.io/Assignment1/',
      link: 'https://github.com/Darkstone007/Assignment1',
      category: 'technical',
      status: 'Completed'
    },
    // Creative project: Video editing
    {
      title: 'Video Editing',
      description: 'A short edit focused on telling a story through cuts and pacing.',
      youtube: 'https://www.youtube.com/watch?v=7Cle2RsJGl8',
      category: 'creative',
      status: 'Completed'
    },
    // Creative project: Video design webpage
    {
      title: 'Video Design',
      description: 'A group web page built around video design and presentation.',
      preview: 'https://tadilbek11kz.github.io/video-page/',
      link: 'https://github.com/tadilbek11kz/video-page',
      category: 'creative',
      status: 'Completed'
    },
    // Creative project: Audio-focused webpage
    {
      title: 'Audio Page',
      description: 'A group web page built around sound, with interactive elements.',
      preview: 'https://tadilbek11kz.github.io/audio-page/',
      link: 'https://github.com/tadilbek11kz/audio-page',
      category: 'creative',
      status: 'Completed'
    }
  ];

  // Photo data for media.html (spots stay empty until photos are added)
  // To add one later: src: 'Media/your-file.jpg'
  const photos = [
    { title: 'India Trip' },
    { title: 'Park with Friends' },
    { title: 'Podcast' }
  ];

  // Video data for media.html
  const videos = [
    {
      title: 'Camera Setup for Portfolio',
      src: 'https://www.youtube.com/embed/P02uKRqClg0?si=U2xBHH0yb2vCsSLb'
    },
    {
      title: 'Website Creation Process',
      src: 'https://www.youtube.com/embed/nDTWKTSzp40?si=M2kTasxpYBEsbxyh'
    }
  ];

  // Build one project card (used on projects.html and index.html)
  function makeCard(project) {
    // Determine the primary URL (preview > youtube > link)
    const url = project.preview || project.youtube || project.link || null;
    const card = document.createElement(url ? 'a' : 'div');
    card.className = `project-card ${project.category}`;
    if (url) {
      card.href = url;
      // Outside links open in a new tab, my own pages stay in this one
      if (url.startsWith('http')) {
        card.target = '_blank';
        card.rel = 'noreferrer';
      }
    }
    // Turn 'In progress' into 'in-progress' for the CSS color
    const statusClass = project.status.toLowerCase().replace(/ /g, '-');
    card.innerHTML = `
      ${project.image ? `<img src="${project.image}" alt="${project.title}">` : '<div class="image-slot">Image will be added later</div>'}
      <div class="card-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="card-meta">
          <span class="status ${statusClass}">${project.status}</span>
          <span>${project.category}</span>
        </div>
      </div>
    `;
    return card;
  }

  // Render projects on projects.html
  const projectGallery = document.getElementById('project-gallery');
  if (projectGallery) {
    // Function to render projects based on filter
    function renderProjects(filter = 'all') {
      projectGallery.innerHTML = '';
      projects
        .filter(project => filter === 'all' || project.category === filter)
        .forEach(project => projectGallery.appendChild(makeCard(project)));
    }
    renderProjects();

    // Add event listeners for filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
      });
    });
  }

  // Render featured projects on index.html
  const featured = document.getElementById('featured-projects');
  if (featured) {
    projects
      .filter(project => project.featured)
      .forEach(project => featured.appendChild(makeCard(project)));
  }

  // Render photos on media.html
  const photoGallery = document.getElementById('photo-gallery');
  if (photoGallery) {
    photos.forEach(photo => {
      const card = document.createElement('div');
      card.className = 'media-card';
      card.innerHTML = `
        ${photo.src ? `<img src="${photo.src}" alt="${photo.title}">` : '<div class="image-slot">Image will be added later</div>'}
        <h3>${photo.title}</h3>
      `;
      photoGallery.appendChild(card);
    });
  }

  // Render videos on media.html
  const videoGallery = document.getElementById('video-gallery');
  if (videoGallery) {
    videos.forEach(video => {
      const card = document.createElement('div');
      card.className = 'media-card';
      card.innerHTML = `
        <iframe src="${video.src}" title="${video.title}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        <h3>${video.title}</h3>
      `;
      videoGallery.appendChild(card);
    });
  }
});
