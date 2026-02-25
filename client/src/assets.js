const base = process.env.REACT_APP_ASSET_BASE_URL || "";

export const assets = {
  heroPoster: `${base}/images/hero-poster.svg`,
  cars: [
    "https://www.supercars.net/blog/wp-content/uploads/2024/01/2026-Zenvo-Aurora-Agil-002-2160-2048x1152.jpg",
    "https://www.supercars.net/blog/wp-content/uploads/2021/06/A-Passion-for-Elagance-1.jpg",
    "https://www.supercars.net/blog/wp-content/uploads/2015/12/968402-770x683.jpg",
    "https://www.supercars.net/blog/wp-content/uploads/2024/07/Lamborghini-Revuelto.jpg",
  ],
  craftsmanship: `${base}/images/craftman.jpg`,
  experience: `${base}/images/public%20experience.png`,
  detailTech: `${base}/images/detail-tech.svg`,
  gallery: [
    `${base}/images/public%20experience.png`,
    "https://www.supercars.net/blog/wp-content/uploads/2024/01/2026-Zenvo-Aurora-Agil-002-2160-2048x1152.jpg",
    "https://www.supercars.net/blog/wp-content/uploads/2021/06/A-Passion-for-Elagance-1.jpg",
    "https://www.supercars.net/blog/wp-content/uploads/2015/12/968402-770x683.jpg",
    "https://www.supercars.net/blog/wp-content/uploads/2024/07/Lamborghini-Revuelto.jpg",
    `${base}/images/detail-tech.svg`,
  ],
};
