const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

export const portfolioCategories = [
  {
    id: 'long-form',
    title: 'Long-Form Documentary & YouTube Editing',
    videos: [
      {
        title: 'The Weirdest Racing Cars Ever Made — Long-Form Documentary Edit',
        url: 'https://youtu.be/4Li_s-yLihU',
      },
      {
        title: 'True Crime Documentary — Long-Form Editing',
        url: 'https://youtu.be/MUn9lPcry-E',
      },
      {
        title: 'Horror Movie Recap — Long-Form Storytelling',
        url: 'https://youtu.be/P7OpTyy-530',
      },
    ],
  },
  {
    id: 'short-form',
    title: 'Short-Form Content Editing',
    videos: [
      {
        title: 'Creator Clip — Kinetic Typography & Caption Design',
        url: 'https://youtube.com/shorts/84cj0siYA2Y',
      },
      {
        title: 'Talking Head — Motion Graphics & Text Animation',
        url: 'https://youtube.com/shorts/741me1LkuDU',
      },
      {
        title: 'UGC Product Ad — Jewelry & Text Animation',
        url: 'https://youtube.com/shorts/30qrrG4lyTo',
      },
      {
        title: 'Creator Content — Motion Graphics & Typography',
        url: 'https://youtube.com/shorts/QoNPe7rz5Jk',
      },
      {
        title: 'Viral Clip — Typography & Caption Styling',
        url: 'https://youtube.com/shorts/Es7xv94OTUo',
      },
    ],
  },
  {
    id: 'motion',
    title: 'Motion Graphics & Animation',
    videos: [
      {
        title: 'Social Media Outro — Motion & Sound Design',
        url: 'https://youtube.com/shorts/edIXKPje_Xs',
      },
      {
        title: 'Coca-Cola — Product Motion Design',
        url: 'https://youtube.com/shorts/nvgdSf7nIMM',
      },
      {
        title: 'Microsoft vs. Apple — AI Storytelling',
        url: 'https://youtube.com/shorts/p6RX0P9z3fQ',
      },
    ],
  },
  {
    id: 'event',
    title: 'Event & Lifestyle Editing',
    videos: [
      {
        title: 'JW Picnic Event Highlight',
        url: 'https://youtu.be/w41YPB0fKu0',
      },
    ],
  },
]

export const youtubeVideoId = (url) => {
  try {
    const parsed = new URL(url)
    if (parsed.hostname === 'youtu.be') {
      return parsed.pathname.replace(/^\//, '').split('/')[0]
    }
  } catch {
    return null
  }

  const shorts = url.match(/\/shorts\/([^/?&]+)/)
  if (shorts?.[1]) return shorts[1]

  const watch = url.match(/[?&]v=([^&]+)/)
  if (watch?.[1]) return watch[1]

  return null
}

const isShortFormUrl = (url) => /\/shorts\//i.test(url)

const renderVideoCard = (video) => {
  const id = youtubeVideoId(video.url)
  const thumb = id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : ''
  const short = isShortFormUrl(video.url)
  const safeTitle = escapeHtml(video.title)
  const safeUrl = escapeHtml(video.url)

  return `
    <a
      class="portfolio-video-card${short ? ' is-short' : ''}"
      href="${safeUrl}"
      target="_blank"
      rel="noreferrer noopener"
      aria-label="${safeTitle} — watch on YouTube"
    >
      <span class="portfolio-video-thumb">
        ${
          thumb
            ? `<img src="${thumb}" alt="" width="480" height="360" loading="lazy" decoding="async" />`
            : ''
        }
        <span class="portfolio-video-play" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z" /></svg>
        </span>
        ${short ? '<span class="portfolio-video-format">Short</span>' : ''}
      </span>
      <span class="portfolio-video-title">${safeTitle}</span>
    </a>
  `
}

export const renderPortfolioCatalog = () => `
  <div class="portfolio-catalog" aria-labelledby="portfolio-catalog-title">
    <div class="portfolio-catalog-intro" data-aos="fade-up">
      <h2 id="portfolio-catalog-title">Portfolio reels</h2>
      <p>Long-form, Shorts, motion, and event cuts — each card opens the edit on YouTube.</p>
    </div>
    ${portfolioCategories
      .map(
        (category, categoryIndex) => `
      <section class="portfolio-category" aria-labelledby="portfolio-${category.id}" data-aos="fade-up" data-aos-delay="${Math.min(categoryIndex * 80, 240)}">
        <h3 id="portfolio-${category.id}">${escapeHtml(category.title)}</h3>
        <div class="portfolio-video-grid">
          ${category.videos.map(renderVideoCard).join('')}
        </div>
      </section>
    `
      )
      .join('')}
  </div>
`