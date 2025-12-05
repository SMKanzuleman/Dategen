// Configure Tailwind with Dark Mode and Custom Colors
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            colors: {
                brand: {
                    50: 'rgb(var(--brand-50) / <alpha-value>)',
                    100: 'rgb(var(--brand-100) / <alpha-value>)',
                    500: 'rgb(var(--brand-500) / <alpha-value>)',
                    600: 'rgb(var(--brand-600) / <alpha-value>)',
                    700: 'rgb(var(--brand-700) / <alpha-value>)',
                }
            },
            animation: {
                blob: "blob 7s infinite",
            },
            keyframes: {
                blob: {
                    "0%": { transform: "translate(0px, 0px) scale(1)" },
                    "33%": { transform: "translate(30px, -50px) scale(1.1)" },
                    "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
                    "100%": { transform: "translate(0px, 0px) scale(1)" },
                },
            },
        }
    }
}

// --- Logic: Theme & Dark Mode ---

function toggleDarkMode() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Expanded Color Palette
const themes = {
    blue: { '50': '239 246 255', '100': '219 234 254', '500': '59 130 246', '600': '37 99 235', '700': '29 78 216' },
    purple: { '50': '250 245 255', '100': '243 232 255', '500': '168 85 247', '600': '147 51 234', '700': '126 34 206' },
    emerald: { '50': '236 253 245', '100': '209 250 229', '500': '16 185 129', '600': '5 150 105', '700': '4 120 87' },
    rose: { '50': '255 241 242', '100': '255 228 230', '500': '244 63 94', '600': '225 29 72', '700': '190 18 60' },
    orange: { '50': '255 247 237', '100': '255 237 213', '500': '249 115 22', '600': '234 88 12', '700': '194 65 12' },
    cyan: { '50': '236 254 255', '100': '207 250 254', '500': '6 182 212', '600': '8 145 178', '700': '14 116 144' },
    teal: { '50': '240 253 250', '100': '204 251 241', '500': '20 184 166', '600': '13 148 136', '700': '15 118 110' },
    indigo: { '50': '238 242 255', '100': '224 231 255', '500': '99 102 241', '600': '79 70 229', '700': '67 56 202' }
};

function setTheme(colorName) {
    const theme = themes[colorName];
    const root = document.documentElement;
    Object.keys(theme).forEach(key => root.style.setProperty(`--brand-${key}`, theme[key]));
}

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.classList.add('dark');
}

// --- Logic: Modal Handling ---
function toggleModal(modalID) {
    const modal = document.getElementById(modalID);
    const inputs = document.getElementById('convert-inputs');
    const progress = document.getElementById('progress-container');

    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
        // Reset view when closing
        setTimeout(() => {
            inputs.classList.add('hidden');
            progress.classList.add('hidden');
            document.getElementById('processBtn').classList.remove('hidden');
        }, 300);
    }
}

// File Input Display
document.getElementById('file-upload').addEventListener('change', function (e) {
    const fileName = e.target.files[0]?.name || "ZIP up to 50MB";
    document.getElementById('file-name-display').textContent = fileName;
});

// --- Logic: CSV Generation ---
function generateCSV() {
    const dayInput = parseInt(document.getElementById('startDay').value);
    const monthInput = parseInt(document.getElementById('startMonth').value);

    if (!dayInput) { alert("Please enter a day."); return; }

    const urduMonths = ["جنوری", "فروری", "مارچ", "اپریل", "مئی", "جون", "جولائی", "اگست", "ستمبر", "اکتوبر", "نومبر", "دسمبر"];
    let currentDate = new Date(2025, monthInput, dayInput);

    if (currentDate.getMonth() !== monthInput) {
        alert("Invalid date for this month.");
        return;
    }

    let csvContent = "Day,Month\n";
    while (currentDate.getMonth() === monthInput) {
        let d = currentDate.getDate();
        let m = currentDate.getMonth();
        let formattedDay = d < 10 ? '0' + d : d;
        csvContent += `${formattedDay},${urduMonths[m]}\n`;
        currentDate.setDate(currentDate.getDate() + 1);
    }

    const blob = new Blob(["\uFEFF" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `urdu_dates_${urduMonths[monthInput]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// --- Helper: Convert Image Blob to WebP ---
function convertToWebP(blob) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(blob);

        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);

            canvas.toBlob((webpBlob) => {
                URL.revokeObjectURL(url);
                resolve(webpBlob);
            }, 'image/webp', 0.85); // 0.85 quality
        };

        img.onerror = (err) => {
            URL.revokeObjectURL(url);
            reject(err);
        };

        img.src = url;
    });
}

// --- Logic: Progress Bar Helper ---
function updateProgress(percent, message) {
    const circle = document.getElementById('progress-circle');
    const text = document.getElementById('progress-text');
    const status = document.getElementById('progress-status');

    // Circumference of circle with r=56 is 2 * pi * 56 ≈ 351.86
    const circumference = 351.86;
    const offset = circumference - (percent / 100) * circumference;

    circle.style.strokeDashoffset = offset;
    text.textContent = Math.round(percent) + '%';
    status.textContent = message;
}

// --- Logic: ZIP Processing (Flat Structure with Sequential Naming) ---
async function processZip() {
    const btn = document.getElementById('processBtn');
    const inputs = document.getElementById('convert-inputs');
    const progressContainer = document.getElementById('progress-container');

    const fileInput = document.getElementById('file-upload');
    const mainFolderName = document.getElementById('mainFolderName').value;

    if (fileInput.files.length === 0) {
        alert("Please upload a ZIP file first.");
        return;
    }
    if (!mainFolderName) {
        alert("Please fill in the folder name.");
        return;
    }

    try {
        // UI: Switch to Progress View
        inputs.classList.add('hidden');
        btn.classList.add('hidden');
        progressContainer.classList.remove('hidden');
        progressContainer.classList.add('flex');

        updateProgress(5, "Reading ZIP file...");

        const zip = new JSZip();
        const uploadedFile = fileInput.files[0];
        const contents = await zip.loadAsync(uploadedFile);

        updateProgress(15, "Sorting images...");

        // 1. Collect and Sort Images
        let allImages = [];
        zip.forEach((relativePath, zipEntry) => {
            if (!zipEntry.dir && (relativePath.match(/\.(jpg|jpeg|png|webp)$/i))) {
                allImages.push(zipEntry);
            }
        });

        // Natural numeric sort
        allImages.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));

        let goldFiles = [];
        let petrolFiles = [];

        for (const file of allImages) {
            const lowerName = file.name.toLowerCase();
            if (lowerName.includes("gold")) {
                goldFiles.push(file);
            } else {
                petrolFiles.push(file);
            }
        }

        // 2. Create Zip Structure
        const newZip = new JSZip();
        const mainFolder = newZip.folder(mainFolderName);

        // Create Parent Folders for Categories (No date subfolders inside)
        const goldParentFolder = mainFolder.folder("Gold");
        const petrolParentFolder = mainFolder.folder("Petrol");

        const totalGold = goldFiles.length;
        const totalPetrol = petrolFiles.length;
        const totalOperations = totalGold + totalPetrol;
        let processedOps = 0;

        // --- 3. Process GOLD Files ---
        for (let i = 0; i < totalGold; i++) {
            const goldFile = goldFiles[i];
            const goldBlob = await goldFile.async("blob");
            const goldWebP = await convertToWebP(goldBlob);

            // Naming: gold_price_in_pakistan_1.webp
            // We append number to prevent overwrite in the same folder
            const filename = `gold_price_in_pakistan_${i + 1}.webp`;

            goldParentFolder.file(filename, goldWebP);

            processedOps++;
            updateProgress(15 + ((processedOps / totalOperations) * 80), `Converting Gold Image ${i + 1}...`);
        }

        // --- 4. Process PETROL Files ---
        for (let i = 0; i < totalPetrol; i++) {
            const petrolFile = petrolFiles[i];
            const petrolBlob = await petrolFile.async("blob");
            const petrolWebP = await convertToWebP(petrolBlob);

            // Naming: petrol_price_in_pakistan_1.webp
            const filename = `petrol_price_in_pakistan_${i + 1}.webp`;

            petrolParentFolder.file(filename, petrolWebP);

            processedOps++;
            updateProgress(15 + ((processedOps / totalOperations) * 80), `Converting Petrol Image ${i + 1}...`);
        }

        updateProgress(98, "Generating Final ZIP...");

        // 5. Download
        const content = await newZip.generateAsync({ type: "blob" });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = `${mainFolderName}.zip`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        updateProgress(100, "Done!");

        setTimeout(() => {
            toggleModal('convertModal');
        }, 1500);

    } catch (err) {
        console.error(err);
        alert("Error processing/converting images. Please check console.");
        toggleModal('convertModal');
    }
}
