Put facility images here so the frontend can load them automatically.

Folder structure and naming convention:

- assets/images/<facilityKey>/
  - 1.jpg
  - 2.jpg
  - 3.png

Where <facilityKey> should be one of:
- phongHoc
- phongLab
- thuVien
- phongMay
- phongTheLuc
- canTin

Rules:
- Use sequential numbers starting at 1 for filenames (1.jpg, 2.jpg, ...).
- Supported formats: .jpg, .png, .webp.
- You can mix formats; the loader will try .jpg then .png for each index.
- Captions: if you want a caption shown, create a file named captions.json in the same folder with an array of strings, e.g.:
  ["Phòng Học 1","Phòng Học 2"]

How the frontend uses images:
- When the page loads, the frontend attempts to load images from each facility folder up to 10 images.
- If external images are found, they replace the default placeholder gallery images.

Example:
- assets/images/phongHoc/1.jpg
- assets/images/phongHoc/2.jpg
- assets/images/phongHoc/captions.json

After you add images and optional captions, refresh the page and open any gallery. The new images will be used automatically.