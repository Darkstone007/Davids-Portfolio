# David's Portfolio

Portfolio of David Ziklag Foster. Built from my original [Portfolio](https://github.com/Darkstone007/Portfolio) and my [Journal](https://github.com/Darkstone007/Journal). Everything that was used is written down in [SOURCES.md](SOURCES.md).

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: name, intro, selected work, three words, links |
| `projects.html` | All projects with filters |
| `projects/` | One folder for each project with its own page and images |
| `capstone.html` | Capstone placeholder (Meaning Atlas) |
| `media.html` | Only videos and photos from the projects |
| `about.html` | About me, skills and my own photos |
| `contact.html` | Contact details and CV |
| `main.css` | Colors and layout (change the values at the top) |
| `script.js` | Project list, photos, videos, dark/light button |

## Adding my writing

Open `projects/` then the project folder then `index.html` and look for `WRITE HERE`. Swap the line with `write-spot` for normal paragraphs: `<p>My writing</p>`.

## Adding a photo

1. Put it in the `images` folder of that project.
2. On the project page, swap the empty spot for `<img src="images/photo-1.jpg" alt="what the photo shows">`.
3. For the card on the projects page, add `image: 'projects/folder-name/images/cover.jpg'` to that project in `script.js`.

## Adding a video

On the project page there is a hidden example under Video. Take the arrows around it away and change `VIDEO_ID` to the part after `v=` in the YouTube link.

## Adding a project

Copy a folder in `projects/`, rename it, change the text, then add it to the `projects` list in `script.js`.

## Live site

https://darkstone007.github.io/Davids-Portfolio/
