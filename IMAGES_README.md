# Palaka Resorts — Section-by-Section Image Guide

All active website images are organized in category subfolders inside:
`src/assets/photos/`

> **Important Rules:**
> - Only **`.png`** files are loaded (`src/utils/photos.js` scans `../assets/photos/**/*.png`).
> - When replacing a photo, save it as **`.png`** with the **exact same filename** inside its matching subfolder below.
> - Unused/archived media files have been moved to `unused-assets/` at the root of `palaka-demo/`.

---

## Homepage (Top to Bottom)

### Section 1: Hero Landing (`#top`)
| Slot on Page | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| Full-screen background photo | `hero/hero.png` | Wide **landscape** aerial/panoramic view of Palaka Resorts & Sri Ramadevara Dam backwaters |

---

### Section 2: Welcome to Palaka (`#about`)
| Slot on Page | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| Main large photo (left) | `resort/resort-1.png` | Scenic resort grounds, pathways, or cottage architecture |
| Floating secondary badge photo | `lawn/lawn-1.png` | Manicured green lawns / natural sanctuary grounds |

---

### Section 3: Signature Experiences — *"What Awaits at Palaka"* (`#highlights`)
| Experience Slide | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| `01` Water Sports & Boating | `watersports/watersports-1.png` | Speedboat / backwater adventure (**landscape** recommended) |
| `02` Pool & Rain Dance | `pool/pool-1.png` | Swimming pool wide shot (**landscape** recommended) |
| `03` All Meals & Bar Attached | `dining/dining-1.png` | Open-breeze dining hall / culinary pavilion |
| `04` Indoor & Outdoor Games | `resort/resort-1.png` | Resort sports turf / open-air grounds |
| `05` Kids' Play Area & Policy | `lawn/lawn-1.png` | Enclosed garden lawn / kids' play area |
| `06` Bonfire with Music | `bonfire/bonfire-1.png` | Evening crackling woodfire pit |

---

### Section 4: Water Activities Showcase (`#water-activities`)
| Card in Carousel | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| `01 / 05` Scenic Cruise Boat Voyage | `watersports/watersports-3.png` | Guided cruise boat ride on the reservoir |
| `02 / 05` High-Speed Boat Sprint | `watersports/watersports-1.png` | High-speed boat carving across open water |
| `03 / 05` Scenic Kayaking Excursion | `watersports/watersports-2.png` | Kayaking along calm riverbanks |
| `04 / 05` Inflatable Bumper Tube Ride | `watersports/watersports-4.png` | Bumper donut tube ride pulled by speedboat |
| `05 / 05` Giant Banana Boat Ride | `watersports/watersports-6.png` | Group riding the banana boat |

---

### Section 5: Packages (`#packages`)
- Text & pricing cards only (no photos).

---

### Section 6: Accommodations — *"Private Villas & Serene Cottages"* (`#rooms`)
| Card & Photo Slider | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| **Deluxe Room** (`1/3`) | `cottage/cottage-1.png` | Deluxe room main exterior / hero shot |
| **Deluxe Room** (`2/3`) | `cottage/cottage-2.png` | Deluxe room interior bed & warm accents |
| **Deluxe Room** (`3/3`) | `cottage/cottage-3.png` | Additional room angle / balcony / bathroom |
| **Premium Cottage** (`1/6`) | `resort/resort-1.png` | Cottage exterior amid greenery |
| **Premium Cottage** (`2/6`) | `resort/resort-2.png` | Cottage view #2 |
| **Premium Cottage** (`3/6`) | `resort/resort-3.png` | Cottage view #3 |
| **Premium Cottage** (`4/6`) | `resort/resort-4.png` | Cottage view #4 |
| **Premium Cottage** (`5/8`) | `resort/resort-5.png` | Cottage view #5 |
| **Premium Cottage** (`6/8`) | `resort/resort-6.png` | Cottage view #6 |
| **Premium Cottage** (`7/8`) | `resort/resort-7.png` | Stone pathways & two-storey cottage lawn view |
| **Premium Cottage** (`8/8`) | `resort/resort-8.png` | Gabled resort entrance pavilion & walkway |

---

### Section 7: Visual Chronicle — *"Glimpses of Palaka Life"* (`#gallery`)

#### Main 8-Photo Orbit / Mobile Slider
| Slide | Caption on Site | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- | :--- |
| `01 / 08` | Backwaters Kayaking | `watersports/watersports-1.png` | Backwater water sports action shot |
| `02 / 08` | Heritage Tiled Cottage | `cottage/cottage-1.png` | Mangalore-tile roof cottage in palm greenery |
| `03 / 08` | Azure Swimming Pool | `pool/pool-1.png` | Crystal-clear swimming pool |
| `04 / 08` | Authentic Karnataka Feast | `dining/dining-1.png` | Regional dining pavilion / food spread |
| `05 / 08` | Dam Pathways & Grounds | `resort/resort-1.png` | Scenic walking/cycling pathways |
| `06 / 08` | Starry Campfire Nights | `bonfire/bonfire-1.png` | Crackling evening bonfire |
| `07 / 08` | Speedboat Adventure | `watersports/watersports-2.png` | Water sports / kayaking / boating adventure |
| `08 / 08` | Serene Cottage Interior | `cottage/cottage-2.png` | Spacious cottage bedroom interior |

#### *"Browse All Photos"* Fullscreen Lightbox (All Gallery Categories)
Includes every `.png` in `src/assets/photos/` (excluding `hero/hero.png`) in this order:
1. **Pool (`pool/`):** `pool-1.png`, `pool-2.png`, `pool-3.png`
2. **Water Sports (`watersports/`):** `watersports-1.png` – `watersports-8.png`
3. **Cottages (`cottage/`):** `cottage-1.png` – `cottage-3.png`
4. **Dining (`dining/`):** `dining-1.png`, `dining-2.png`
5. **Lawns (`lawn/`):** `lawn-1.png` – `lawn-3.png`
6. **Resort Grounds (`resort/`):** `resort-1.png` – `resort-8.png`
7. **Bonfire (`bonfire/`):** `bonfire-1.png`

---

### Section 8: Bar & Culinary Pavilion (`#dining`)
| Toggle Button | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| **Dining Pavilion** | `dining/dining-1.png` | Open-breeze dining hall / bar pavilion |
| **Buffet Spread** | `dining/dining-2.png` | Freshly prepared Veg & Non-Veg buffet spread |

---

### Sections 9–11: Reviews, Enquiry & Footer
- Text, icons, and map embed only (no photos).

---

## Dedicated Water Activities Page (`/water-activities`)

### 1. Complimentary Cruise Boat Spotlight Banner
| Slot on Page | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| Banner photo (left) | `watersports/watersports-3.png` | Scenic Cruise Boat Voyage on Sri Ramadevara Dam |

### 2. Water Sports & Adventure Rides Carousel
| Card | Path (`src/assets/photos/`) | What It Should Show |
| :--- | :--- | :--- |
| Cruise Boat (`FREE with stay`) | `watersports/watersports-3.png` | Cruise boat voyage |
| Speed Boat Ride (`₹200 / head`) | `watersports/watersports-1.png` | Speedboat slicing backwater ripples |
| Kayaking Excursion (`₹200 / head`) | `watersports/watersports-2.png` | Kayaking along calm riverbanks |
| Bumper Tube Ride (`₹300 / head`) | `watersports/watersports-4.png` | Inflatable bumper donut ride |
| Banana Boat Ride (`₹350 / head`) | `watersports/watersports-6.png` | Group banana boat ride |

### 3. Visual Chronicle of Watersports (6-Photo Grid)
| Grid Item | Caption on Page | Path (`src/assets/photos/`) |
| :--- | :--- | :--- |
| Photo 1 | Speed Boat Slicing Backwater Ripples | `watersports/watersports-1.png` |
| Photo 2 | Serene Kayaking by the Riverbanks | `watersports/watersports-2.png` |
| Photo 3 | Scenic Cruise Boat Voyage | `watersports/watersports-3.png` |
| Photo 4 | High-Speed Wave Spray & Turns | `watersports/watersports-4.png` |
| Photo 5 | Panoramic Dam Backwater Expanse | `watersports/watersports-5.png` |
| Photo 6 | Exciting Group Watersports Run | `watersports/watersports-6.png` |

---

## Archived / Unused Files
All unused, duplicate, and legacy files have been moved to `unused-assets/` so they are preserved safely without cluttering `src/` or `public/`.
