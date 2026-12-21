// Add or edit site entries here. Only the title is required.
const portfolio = {
  cv: [
    {
      title: 'University of North Carolina at Chapel Hill',
      detail: 'PhD in Information & Data Science, 2026–2031 (expected). Advisors: William Payne and Maggie Melo.',
    },
    {
      title: 'University of Denver',
      detail: 'BS in Computer Science and BS in Mathematics, 2022–2026.',
    },
    {
      title: 'Teaching and mentoring',
      detail: 'Math and programming tutoring, makerspace teaching, honors peer mentoring, and the Prison Math Project.',
    },
  ],

  papers: [
    {
      title: 'First Impressions Matter: How CS Syllabi Communicate and Reflect Accessibility Norms',
      detail: 'M. Fatima and A. Oleson. ACM SIGCSE Technical Symposium, 2027.',
    },
    {
      title: 'Teaching Accessible Computing: Design and Evaluation of a Community-Sourced Digital Textbook',
      detail: 'A. Oleson, M. Fatima, and Y. Kim. ACM CHI, 2027.',
    },
    {
      title: 'Exploring Older Adults’ Perceptions and Experiences with Online Dating',
      detail: 'M. Fatima, N. Noah, and S. Das. IEEE BuildSEC, 2024.',
      url: 'https://doi.org/10.1109/BuildSEC64048.2024.00017',
    },
  ],

  research: [
    {
      title: 'Accessible music sequencer',
      detail: 'Building a browser-based music sequencer for blind and low-vision users, with keyboard navigation and screen-reader support.',
    },
    {
      title: 'Accessibility in computing education',
      detail: 'Studying how CS syllabi communicate accessibility and how a community-sourced textbook can support teaching accessible computing.',
    },
  ],

  projects: [
    {
      title: 'Accessibility in computing education',
      detail: 'Studying how CS syllabi communicate accessibility and how a community-sourced textbook can support teaching accessible computing.',
      guide: 'accessible-syllabi.html',
    },
    {
      title: 'Syllabus moodboards',
      detail: 'Visual exploration for my research on accessibility in computer science syllabi.',
      image: 'syllabus-moodboards.png',
      alt: 'Collage of annotated computer science syllabi comparing accommodation language, deadlines, and tone.',
      width: 1692,
      height: 997,
    },
    {
      title: 'NoCapAfterCap',
      detail: 'Won 2nd place in the graduate category at the Datathon. I designed and built our project website.',
      url: 'https://vladmartiro.github.io/NoCapAfterCap/',
    },
    {
      title: 'Dino Club at UNC',
      detail: 'I designed the club logo.',
      url: 'https://heellife.unc.edu/organization/dinoclub',
      instagram: 'https://www.instagram.com/dinoclubunc/',
      image: 'dino-club-logo.png',
      alt: 'A smiling dinosaur in a Carolina blue UNC sweater sits on top of the Old Well beside the words Dino Club.',
      width: 1254,
      height: 1254,
    },
    {
      title: 'SPHERE Python library',
      detail: 'A Python library I built using gRPC at USC Information Sciences Institute to streamline access to the SPHERE experimentation infrastructure.',
    },
  ],

  tv: [
    {
      title: 'The Jennifer Hudson Show',
      detail: 'Featured in the 2026 graduation special (Season 4, “Mel B”).',
    },
    {
      title: 'University of Denver undergraduate feature',
      detail: 'Featured student story.',
      url: 'https://www.youtube.com/watch?v=eR_Q_m0CYcI',
    },
    {
      title: 'Once Upon a Tech (2022)',
      detail: 'Before college, I shared what surprised me at MozFest and what I dreamed of building with technology.',
      url: 'https://music.amazon.com/podcasts/11b96fb0-e7b7-4163-8d2e-44e55e10cbdd/episodes/31245fd0-afa3-4835-8503-6394ebe52553/once-upon-a-tech-we-talk-with-muskan-fatima-about-her-surprising-mozfest-experience',
    },
  ],
}

// Match each list to its data-section in index.html.
for (const [section, entries] of Object.entries(portfolio)) {
  if (!entries.length) {
    continue
  }

  const list = document.createElement('ul')

  for (const { title, url, detail, guide, instagram, image, alt, width, height } of entries) {
    const item = document.createElement('li')
    const copy = document.createElement('div')
    const label = document.createElement(url ? 'a' : 'strong')
    label.textContent = title

    if (url) {
      label.href = url
    }

    copy.append(label)

    if (detail) {
      copy.append(document.createElement('br'), detail)
    }

    if (guide) {
      const link = document.createElement('a')
      link.href = guide
      link.textContent = 'Read the accessible syllabi guide →'
      copy.append(document.createElement('br'), link)
    }

    if (instagram) {
      const link = document.createElement('a')
      link.href = instagram
      link.textContent = 'Dino Club on Instagram'
      copy.append(document.createElement('br'), link)
    }

    if (image) {
      item.classList.add('project-with-preview')
      const original = document.createElement(url ? 'a' : 'div')
      original.className = 'project-preview'
      if (url) {
        original.href = image
      }

      const preview = document.createElement('img')
      preview.src = image
      preview.alt = alt
      preview.width = width
      preview.height = height
      preview.loading = 'lazy'
      original.append(preview)
      item.append(original)
    }

    item.append(copy)
    list.append(item)
  }

  document.querySelector(`[data-section="${section}"]`).replaceChildren(list)
}

// Open the section when a link points to it, including the guide's back link.
function openLinkedSection() {
  const section = document.getElementById(location.hash.slice(1))
  if (section instanceof HTMLDetailsElement) {
    section.open = true
  }
}

openLinkedSection()
window.addEventListener('hashchange', openLinkedSection)
