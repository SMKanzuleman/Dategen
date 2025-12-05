# DateGen Pro 🚀

DateGen Pro is a powerful, client-side SaaS tool designed to automate data entry workflows involving Urdu dates and bulk image processing. Built with a modern, responsive UI, it offers seamless CSV generation for Excel and sophisticated image organization tools.

✨ Key Features

1. 📅 Urdu Date CSV Generator

Automate the creation of sequential date lists formatted specifically for Excel.

- **Localized Output**: Generates dates with Urdu month names (e.g., `06 دسمبر`).
- **Excel Optimized**: Includes UTF-8 BOM encoding to ensure Urdu characters render correctly in Microsoft Excel.
- **Smart Logic**: Automatically detects month boundaries (e.g., February ends on the 28th/29th) to prevent invalid dates.
- **Split Columns**: Exports separate columns for `Day` and `Month` for better data filtering.

2. 🖼️ Bulk Image Converter & Organizer

A robust tool for processing ZIP archives of raw images.

- **Intelligent Sorting**: Automatically scans a ZIP file and separates images into `Gold` and `Petrol` categories based on filenames.
- **WebP Conversion**: Converts all images to high-efficiency `.webp` format on the client side to save space.
- **Automated Renaming**: Renames files sequentially (e.g., `gold_price_in_pakistan_1.webp`) to ensure consistency.
- **Structured Output**: Generates a downloadable ZIP containing:
  ```
  User_Folder_Name/
  ├── Gold/
  │   ├── gold_price_in_pakistan_1.webp
  │   └── ...
  └── Petrol/
      ├── petrol_price_in_pakistan_1.webp
      └── ...
  ```

3. 🎨 Modern UI/UX

- **8 Color Themes**: Switch instantly between Blue, Purple, Emerald, Rose, Orange, Cyan, Teal, and Indigo.
- **Dark Mode**: Fully supported system-aware dark mode.
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices.
- **Interactive Feedback**: Includes animated circular progress bars for batch processing tasks.

🛠️ Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS (CDN)
- **Compression**: JSZip (Client-side ZIP handling)
- **Font**: Inter (via Google Fonts)

🚀 Getting Started

Since DateGen Pro is a client-side application, no server installation is required.

### Prerequisites

A modern web browser (Chrome, Firefox, Edge, Safari).

### Installation

1.  Download the `index.html` file.
2.  Open the file directly in your browser.
3.  Enjoy! The app is ready to use immediately.

📖 Usage Guide

### Generating a CSV

1.  Enter the **Start Day** (numeric, e.g., `1`).
2.  Select the **Month** from the dropdown menu.
3.  Click **Download CSV**.
4.  Open the file in Excel; the encoding is handled automatically.

### Converting Images

1.  Click the **Convert** button in the top navigation bar.
2.  Upload a ZIP file containing your source images (JPEG, PNG, WebP).
    > **Note**: Images containing "gold" in the name go to the `Gold` folder; others go to `Petrol`.
3.  Enter a name for the **Main (Root) Folder Name**.
4.  Click **Process & Download**.
5.  Watch the progress bar as images are converted and re-zipped.

⚙️ Customization

### Changing the Default Theme

The application uses CSS variables for theming. You can modify the default theme in the `<style>` block within the `<head>` section:

```css
:root {
    --brand-50: 239 246 255;
    --brand-500: 59 130 246; /* Change these RGB values */
    /* ... */
}
```

🔒 Privacy

DateGen Pro operates **100% Client-Side**.

- No data is sent to any server.
- Your ZIP files and images are processed locally within your browser's memory.
- Your data remains private and secure.

📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Built with ❤️ for automation enthusiasts.
