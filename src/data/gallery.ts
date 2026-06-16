export interface GalleryImage {
  src: string;
  alt: string;
}

export interface GalleryCategory {
  id: string;
  title: string;
  images: GalleryImage[];
}

export const galleryData: GalleryCategory[] = [
  {
    id: "ambience",
    title: "Cafe Ambience",
    images: [
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/21fc4d68efff98ca03416eeab90aab49.jpeg",
        alt: "Cafe Ambience 1"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/030a99dc7f322978b13c6302cd5ea1e4.jpeg",
        alt: "Cafe Ambience 2"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/f5560137e5f8fc8badab68fcc6bbd5a0.jpeg",
        alt: "Cafe Ambience 3"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/de9efcd87e7908f1d452e88c450d48b8.jpeg",
        alt: "Cafe Ambience 4"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/f5dc4bc4a895094bdf5f3fc8921d69a4.jpeg",
        alt: "Cafe Ambience 5"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/7aac7e7d00cf77f21a4866500e5e07f3.jpeg",
        alt: "Cafe Ambience 6"
      }
    ]
  },
  {
    id: "celebrations",
    title: "Celebrations & Decor",
    images: [
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/24bb9af11c84d31b7457537a8f9e597e.jpeg",
        alt: "Celebration 1"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/0832a011dc31b3884cf6f816e6d8015a.jpeg",
        alt: "Celebration 2"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/4e7fccc6e519d48ff919eb9e6ceb7d55.jpeg",
        alt: "Celebration 3"
      }
    ]
  },
  {
    id: "food-drinks",
    title: "Food & Drinks",
    images: [
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/ad975bb5a3c3032862f347686d3bc667.jpeg",
        alt: "Food & Drinks 1"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/cca4014af17f6e2dd579ed4cc9dfb035.jpeg",
        alt: "Food & Drinks 2"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/2ad73423e017e937f40a7482a9110c8e.jpeg",
        alt: "Food & Drinks 3"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/f65b4387ff466f0d1795f31459e1694a.jpeg",
        alt: "Food & Drinks 4"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/24b62c36a31c8ed8cf3a6cc662b3b2e1.jpeg",
        alt: "Food & Drinks 5"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/90a40dee847f0634c2af25b62c089030.jpeg",
        alt: "Food & Drinks 6"
      }
    ]
  },
  {
    id: "menu-photos",
    title: "Menu",
    images: [
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/ca9bdcc20f59626a1734991e77e17fe4.jpeg",
        alt: "Menu 1"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/2eed5554ae31158dd56902cc8fb35b6b.jpeg",
        alt: "Menu 2"
      },
      {
        src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/gallery/31a08dbf3bf8770b12e6688031f5b4fc.jpeg",
        alt: "Menu 3"
      }
    ]
  }
];

export const teapointGalleryData: GalleryImage[] = [
  {
    src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/teapot_gallery/74c1f02c0d9d1f7e7d40e12a5f3c1217.png",
    alt: "Tea Point 1"
  },
  {
    src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/teapot_gallery/5f74351a0ce9f9e9d813cf09afa48226.JPG",
    alt: "Tea Point 2"
  },
  {
    src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/teapot_gallery/dd87a848c7d589908ea7fcd5c3f7638e.JPG",
    alt: "Tea Point 3"
  },
  {
    src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/teapot_gallery/2581f6f2528fe77aeccc3478e02ffadd.JPG",
    alt: "Tea Point 4"
  },
  {
    src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/teapot_gallery/31c8383f6db1c0932bdbe04d0f55d07c.jpeg",
    alt: "Tea Point 5"
  },
  {
    src: "https://hungerlandcafe.com/adminPanel/loginsystem/admin/teapot_gallery/ff55e26ba3c9a82f30a191f877a7d3a4.jpeg",
    alt: "Tea Point 6"
  }
];
