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

const youtubeThumbnailMarkup = (id, { short = false, priority = false } = {}) => {
  const base = `https://i.ytimg.com/vi/${escapeHtml(id)}`
  // Skip mqdefault — browser was picking 320w for narrow Shorts slots and upscaling looked muddy.
  const srcset = [
    `${base}/hqdefault.jpg 480w`,
    `${base}/sddefault.jpg 640w`,
    `${base}/maxresdefault.jpg 1280w`,
  ].join(', ')
  const sizes = '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px'

  return `<img
      class="portfolio-video-thumb-img"
      src="${base}/maxresdefault.jpg"
      srcset="${srcset}"
      sizes="${sizes}"
      alt=""
      width="1280"
      height="720"
      loading="${priority ? 'eager' : 'lazy'}"
      decoding="async"
      data-yt-thumb="${escapeHtml(id)}"
      ${priority ? 'fetchpriority="high"' : ''}
    />`
}

const renderVideoCard = (video, index, categoryIndex) => {
  const id = youtubeVideoId(video.url)
  const short = isShortFormUrl(video.url)
  const safeTitle = escapeHtml(video.title)
  const safeUrl = escapeHtml(video.url)
  const thumb = id ? youtubeThumbnailMarkup(id, { short, priority: index < 3 }) : ''
  const extraMobile = categoryIndex >= 2 ? ' is-extra-mobile' : ''

  return `
    <a
      class="portfolio-video-card${short ? ' is-short' : ''}${extraMobile}"
      href="${safeUrl}"
      target="_blank"
      rel="noreferrer noopener"
      aria-label="${safeTitle} — watch on YouTube"
    >
      <span class="portfolio-video-thumb">
        ${thumb}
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
      <section
        class="portfolio-category"
        aria-labelledby="portfolio-${category.id}"
        data-video-count="${category.videos.length}"
        data-aos="fade-up"
        data-aos-delay="${Math.min(categoryIndex * 80, 240)}"
      >
        <h3 id="portfolio-${category.id}">${escapeHtml(category.title)}</h3>
        <div class="portfolio-video-grid" id="portfolio-grid-${category.id}">
          ${category.videos
            .map((video, videoIndex) => {
              const globalIndex =
                portfolioCategories
                  .slice(0, categoryIndex)
                  .reduce((sum, group) => sum + group.videos.length, 0) + videoIndex
              return renderVideoCard(video, globalIndex, videoIndex)
            })
            .join('')}
        </div>
        ${
          category.videos.length > 2
            ? `<button
              type="button"
              class="portfolio-see-more"
              aria-expanded="false"
              aria-controls="portfolio-grid-${category.id}"
              data-hidden-count="${category.videos.length - 2}"
            >
              See more (${category.videos.length - 2})
            </button>`
            : ''
        }
      </section>
    `
      )
      .join('')}
  </div>
`

const thumbnailFallbackQualities = ['sddefault', 'hqdefault']

/** Step down YouTube poster quality when maxresdefault is missing for a video. */
const MOBILE_PORTFOLIO_QUERY = '(max-width: 640px)'

export const wirePortfolioSeeMore = () => {
  const mobileQuery = window.matchMedia(MOBILE_PORTFOLIO_QUERY)

  const syncSection = (section) => {
    const button = section.querySelector('.portfolio-see-more')
    const hiddenCount = Number(button?.dataset.hiddenCount) || 0

    if (!button || hiddenCount <= 0) return

    if (!mobileQuery.matches) {
      section.classList.remove('is-expanded')
      button.hidden = true
      button.setAttribute('aria-expanded', 'false')
      return
    }

    button.hidden = false
    const expanded = section.classList.contains('is-expanded')
    button.textContent = expanded ? 'See less' : `See more (${hiddenCount})`
    button.setAttribute('aria-expanded', String(expanded))
  }

  document.querySelectorAll('.portfolio-category[data-video-count]').forEach((section) => {
    const button = section.querySelector('.portfolio-see-more')
    if (!button) return

    button.addEventListener('click', () => {
      section.classList.toggle('is-expanded')
      syncSection(section)
    })

    syncSection(section)
  })

  mobileQuery.addEventListener('change', () => {
    document.querySelectorAll('.portfolio-category[data-video-count]').forEach(syncSection)
  })
}

export const wirePortfolioThumbnails = () => {
  document.querySelectorAll('img[data-yt-thumb]').forEach((img) => {
    const id = img.dataset.ytThumb
    if (!id) return

    let step = 0
    img.addEventListener('error', () => {
      if (step >= thumbnailFallbackQualities.length) return

      img.removeAttribute('srcset')
      img.removeAttribute('sizes')
      img.src = `https://i.ytimg.com/vi/${id}/${thumbnailFallbackQualities[step]}.jpg`
      step += 1
    })
  })
}