# David's Portfolio

I'm David Ziklag Foster and this is my portfolio. I study Interactive Media at NYU Abu Dhabi, and I made this site to show my technical projects and my creative ones in the same place. I based it on my first [Portfolio](https://github.com/Darkstone007/Portfolio) and my [Journal](https://github.com/Darkstone007/Journal).

**Live site:** https://darkstone007.github.io/Davids-Portfolio/

I use this page to remember where everything is, how I edit it and where the design and code came from.

## Where I keep everything

| File | What I use it for |
|---|---|
| `index.html` | My home page: name, intro, selected work, three words, links |
| `projects.html` | All my projects with filters |
| `projects/` | One folder for each project with its own page and images |
| `capstone.html` | Placeholder for my capstone, Meaning Atlas |
| `media.html` | Only videos and photos from my projects |
| `about.html` | About me, my skills and my own photos |
| `contact.html` | My contact details and CV |
| `main.css` | My colors and layout, I change the values at the top |
| `script.js` | My lists of projects, photos and videos, and the dark/light button |

## How I edit it

**Adding my writing.** I open the project folder in `projects/`, then `index.html`, and look for `WRITE HERE`. I swap the line with `write-spot` for a normal paragraph: `<p>My writing</p>`.

**Adding a photo.** I put it in the `images` folder of that project and swap the empty spot for `<img src="images/photo-1.jpg" alt="what the photo shows">`. For the card on the projects page I also add `image: 'projects/folder-name/images/cover.jpg'` to that project in `script.js`.

**Adding a video.** Each project page without a video has a hidden example under Video. I take the arrows around it away and change `VIDEO_ID` to the part after `v=` in the YouTube link.

**Adding a project.** I copy a folder in `projects/`, rename it, change the text, then add it to the `projects` list in `script.js`.

## Where my design and code came from

### Design

**Layout and fonts.** These come from my class worksheet. I wanted everything centered and evenly spaced, with the reading text on the left because it is easier to read. The fonts I chose were Times New Roman, Poppins and Arial. My three words are on there as well: experimental, detailed and multidisciplinary.

**Colors.** I picked the purples myself and added gold and black to them. White is only a highlight because I didn't want the site to be too bright. Dark is the normal mode and light mode is the inverse of it.

**Logo.** The tree is from my [Journal](https://github.com/Darkstone007/Journal), and it is in the top left there too.

**Project pages and media.** This changed after my portfolio consultation, which I wrote about in my [Journal](https://darkstone007.github.io/Journal/) (6 December 2026). Each project needed its own summary because the full projects can be too much to read, so the link to the real project is now optional. Media is only for images and videos from my projects, and my own photos are on the About page.

**Looking at other portfolios.** I used these lists for ideas on an earlier version. I didn't take any code or images from them.

- [Muzli: creative portfolio websites](https://muz.li/blog/top-100-most-creative-and-unique-portfolio-websites-of-2025/)
- [ADPList: design portfolio examples](https://adplist.org/blog/top-11-design-portfolio-examples-for-inspiration)
- [DesignRush: purple websites](https://www.designrush.com/best-designs/websites/trends/best-purple-web-designs)

### Code

**My first [Portfolio](https://github.com/Darkstone007/Portfolio).** This is what the site is built on. The dark/light button, the fade in when you scroll, the project filter and the lists of projects, photos and videos in `script.js` all started there.

**My [Journal](https://github.com/Darkstone007/Journal).** The header with the logo and the notes at the top of `main.css` follow how I set up the Journal.

**Other things the site uses**

- [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts
- The YouTube player for my videos, which are all from my own channel
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) to put it online

I didn't use any templates, frameworks or JavaScript libraries.

### Guides for parts of the code

I keep these here so I can look up how a part works if I need to change it. Nothing is copied from them.

| Part of the site | Guide |
|---|---|
| Color names in `main.css` | [MDN: custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties) |
| Columns and project grid | [MDN: CSS grid](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout) |
| Phone and tablet sizes | [MDN: media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using) |
| Image spots keeping their shape | [MDN: aspect-ratio](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/aspect-ratio) |
| Remembering dark or light mode | [MDN: localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) |
| Fade in on scroll | [MDN: Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) |
| Putting a video in a page | [MDN: iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe) and [YouTube: embed a video](https://support.google.com/youtube/answer/171780) |
| Text being readable on purple | [W3C: contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html) |

### My projects

The information on each project page comes from that project's own repository or my notes on it.

- Meaning Atlas: [meaning-atlas](https://github.com/Darkstone007/meaning-atlas) and my [Journal](https://darkstone007.github.io/Journal/)
- Maglev Train and the motor videos: [MachineLab](https://github.com/Darkstone007/MachineLab)
- Eden: [eden](https://github.com/Darkstone007/eden)
- Magic Munchkin Battle: [IntroToCsGame](https://github.com/Darkstone007/IntroToCsGame)
- Interactive Media: [Assignment1](https://github.com/Darkstone007/Assignment1)

Three of them were group projects, and the repositories belong to my teammates:

- Digital Comic (Dilemma), made with Liz, Richmond and Ian: [Comic](https://github.com/iam-agyenim/Comic)
- Video Design: [video-page](https://github.com/tadilbek11kz/video-page)
- Audio Page: [audio-page](https://github.com/tadilbek11kz/audio-page)
