// JavaScript for every page of my portfolio
// What is in here, top to bottom:
//   1. dark/light mode button
//   2. sections fading in when you scroll
//   3. my list of projects  <- add new projects here
//   4. my photos and videos for the media page
//   5. the code that turns those lists into cards

// Wait for the page to load before doing anything
document.addEventListener('DOMContentLoaded', () => {

  // ----- 1. DARK / LIGHT MODE -----
  // Dark is the normal one. Light adds the class 'light-mode' to the body and main.css swaps the colors
  const themeToggle = document.getElementById('theme-toggle');

  // The button says what you will get if you click it, not what you are on now
  function updateButton() {
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? 'Dark mode' : 'Light mode';
  }
  updateButton();

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark'); // Remember it for the next page
    updateButton();
  });

  // ----- 2. FADE IN ON SCROLL -----
  // Kept from my first portfolio. Anything with class="section" fades in once it is on screen
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  });

  document.querySelectorAll('.section').forEach(section => {
    section.classList.add('fade');
    observer.observe(section);
  });

  // ----- 3. MY PROJECTS -----
  // Each one has its own folder: projects/folder-name/index.html, that is where the full writing is
  // folder has to match the folder name exactly or the link breaks
  // status: 'Prototype', 'In progress', 'To be completed', 'Completed' or 'Failed'
  // featured: true puts it on the home page (looks best with 3)
  // To add a card image: image: 'projects/folder-name/images/cover.jpg'
  const projects = [
    {
      title: 'Meaning Atlas',
      summary: "My capstone. A website where people add words from their own language that don't translate directly, and see how those words connect to others.",
      folder: 'meaning-atlas',
      category: 'technical',
      status: 'In progress', featured: true
    },
    {
      title: 'Maglev Train',
      summary: "Started as a small maglev train for Machine Lab and became an electromagnet that an Arduino switches on and off.",
      folder: 'maglev-train',
      category: 'technical',
      status: 'Prototype', featured: true
    },
    {
      title: 'PCB Making, 3D Modelling and Printing',
      summary: "Designing my own PCBs, and modelling and 3D printing the parts that go around them.",
      folder: 'pcb-3d-printing',
      category: 'technical',
      status: 'Completed', featured: true
    },
    {
      title: 'Gumdrop Card',
      summary: "Summary will be added later.",
      folder: 'gumdrop-card',
      category: 'creative',
      status: 'Completed'
    },
    {
      title: 'Digital Comic (Dilemma)',
      summary: "An interactive comic where the reader makes choices and the story changes because of them.",
      folder: 'dilemma-comic',
      category: 'creative',
      status: 'Completed'
    },
    {
      title: 'Poetry from the Soul',
      summary: "A collection of my own poems on culture and identity.",
      folder: 'poetry-from-the-soul',
      category: 'creative',
      status: 'Completed'
    },
    {
      title: 'Eden',
      summary: "A playable demo set in Eden, the world of a bigger story I am writing called Aetherion.",
      folder: 'eden',
      category: 'technical',
      status: 'Prototype'
    },
    {
      title: 'Magic Munchkin Battle',
      summary: "A card battle game with Adventure Time characters, written in Python.",
      folder: 'magic-munchkin-battle',
      category: 'technical',
      status: 'Completed'
    },
    {
      title: 'Physical Computing',
      summary: "An interactive LED installation using Arduino.",
      folder: 'physical-computing',
      category: 'technical',
      status: 'Completed'
    },
    {
      title: 'Interactive Media',
      summary: "A small website about me that asks how you feel and plays a video along the way.",
      folder: 'interactive-media',
      category: 'technical',
      status: 'Completed'
    },
    {
      title: 'The IM Movie',
      summary: "A short film I edited for class, focused on telling a story through cuts and pacing.",
      folder: 'im-movie',
      category: 'creative',
      status: 'Completed'
    },
    {
      title: 'Video Design',
      summary: "An interactive video about a morning routine, built into a web page.",
      folder: 'video-page',
      category: 'creative',
      status: 'Completed'
    },
    {
      title: 'Audio Page',
      summary: "A web page built around a quick question and answer interview with Samira and Ili.",
      folder: 'audio-page',
      category: 'creative',
      status: 'Completed'
    }
  ];

  // ----- 4. MEDIA PAGE -----
  // Photos from my projects. folder is the project it opens when you click it
  // To add the photo: src: 'projects/folder-name/images/photo-1.jpg'
  const photos = [
    { title: 'Maglev Train', folder: 'maglev-train' },
    { title: 'Meaning Atlas', folder: 'meaning-atlas' },
    { title: 'PCB Making, 3D Modelling and Printing', folder: 'pcb-3d-printing' },
    { title: 'Gumdrop Card', folder: 'gumdrop-card' },
    { title: 'Digital Comic (Dilemma)', folder: 'dilemma-comic' },
    { title: 'Physical Computing', folder: 'physical-computing' }
  ];

  // My YouTube videos. id is the part after v= in the link
  const videos = [
    { title: 'The IM Movie for Class', id: '7Cle2RsJGl8' },
    { title: 'Camera Setup', id: 'P02uKRqClg0' },
    { title: 'Study', id: 'nDTWKTSzp40' },
    { title: 'Motor with plastic tubing (Machine Lab)', id: 's_SNC1jV6XA' },
    { title: 'Motor with shoelace (Machine Lab)', id: '8Dqn5lWW97M' }
  ];

  // ----- 5. TURNING THE LISTS INTO CARDS -----

  // If there is no image yet it shows an empty spot instead
  function imageOrSpot(src, title) {
    if (src) {
      return `<img src="${src}" alt="${title}">`;
    }
    return '<div class="image-slot">Image will be added later</div>';
  }

  // One project card. The whole card is a link to the project's own page
  function makeCard(project) {
    const card = document.createElement('a');
    card.className = 'project-card';
    card.href = `projects/${project.folder}/index.html`;
    card.innerHTML = `
      ${imageOrSpot(project.image, project.title)}
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <span class="status">${project.status}</span>
    `;
    return card;
  }

  // Projects page (only runs if the page has the gallery on it)
  const projectGallery = document.getElementById('project-gallery');
  if (projectGallery) {
    function renderProjects(filter) {
      projectGallery.innerHTML = '';
      projects
        .filter(project => filter === 'all' || project.category === filter)
        .forEach(project => projectGallery.appendChild(makeCard(project)));
    }
    renderProjects('all');

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
      });
    });
  }

  // Home page, only the featured ones
  const featured = document.getElementById('featured-projects');
  if (featured) {
    projects
      .filter(project => project.featured)
      .forEach(project => featured.appendChild(makeCard(project)));
  }

  // Media page, photos
  const photoGallery = document.getElementById('photo-gallery');
  if (photoGallery) {
    photos.forEach(photo => {
      const link = document.createElement('a');
      link.href = `projects/${photo.folder}/index.html`;
      link.innerHTML = `${imageOrSpot(photo.src, photo.title)}<span>${photo.title}</span>`;
      photoGallery.appendChild(link);
    });
  }

  // Media page, videos
  const videoGallery = document.getElementById('video-gallery');
  if (videoGallery) {
    videos.forEach(video => {
      const figure = document.createElement('figure');
      figure.className = 'video';
      figure.innerHTML = `
        <iframe src="https://www.youtube.com/embed/${video.id}" title="${video.title}" loading="lazy" allowfullscreen></iframe>
        <figcaption>${video.title}</figcaption>
      `;
      videoGallery.appendChild(figure);
    });
  }
});
