# Medical Charges Analytics Dashboard

A stunning, interactive data visualization dashboard for analyzing medical charges data using D3.js and Anime.js.

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A local web server (required due to CORS restrictions)

### Running the Dashboard

**Option 1: Python**
```bash
cd DataVisualize
python -m http.server 8000
```

**Option 2: Node.js**
```bash
cd DataVisualize
npx http-server -p 8000
```

**Option 3: VS Code Live Server**
1. Install the "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

Then open your browser to: `http://localhost:8000`

## ✨ Features

### Currently Implemented

✅ **Key Metrics Cards**
- Total Records: 1,339 patients
- Average Charges: $13,270
- Smoker Premium: 287% increase
- Age Range: 18-64 years

### Visual Design

- 🎨 Modern glassmorphism effects
- 🌈 Vibrant gradient color schemes
- 🌙 Professional dark mode theme
- ✨ Smooth Anime.js animations
- 📱 Fully responsive layout

## 📊 Dataset

The dashboard analyzes `medical-charges.csv` containing 1,339 patient records with:
- Age (18-64 years)
- Sex (male/female)
- BMI (15.96 - 53.13)
- Number of children (0-5)
- Smoker status (yes/no)
- Region (northeast, northwest, southeast, southwest)
- Medical charges ($1,121 - $63,770)

## 🛠️ Technology Stack

- **D3.js v7** - Data visualization and manipulation
- **Anime.js 3.2.1** - Smooth animations
- **Vanilla CSS** - Modern styling with glassmorphism
- **Vanilla JavaScript** - No framework dependencies

## 📁 Project Structure

```
DataVisualize/
├── index.html              # Main dashboard page
├── css/
│   └── styles.css          # Global styles
├── js/
│   ├── main.js             # Application entry point
│   ├── dataLoader.js       # CSV data loading
│   └── animations.js       # Animation controller
├── medical-charges.csv     # Dataset
└── README.md               # This file
```

## 🎯 Roadmap

### Phase 1: Setup & Data Loading ✅
- [x] HTML structure
- [x] CSS framework with glassmorphism
- [x] Data loading pipeline
- [x] Key metrics cards

### Phase 2: Core Charts (Coming Soon)
- [ ] Age vs Charges scatter plot
- [ ] BMI distribution histogram
- [ ] Smoker impact box plot
- [ ] Regional analysis bar chart

### Phase 3: Advanced Charts
- [ ] Children vs charges violin plot
- [ ] Correlation heatmap
- [ ] Interactive filters panel

### Phase 4: Animations & Polish
- [ ] Chart-specific animations
- [ ] Transition effects
- [ ] Loading states

## 🎨 Design Philosophy

The dashboard follows a **modern healthcare aesthetic** with:
- Clean, professional design
- Medical-inspired color palette
- Gradient backgrounds (deep blues to purples)
- Glassmorphism for depth and premium feel
- Dark mode for reduced eye strain

## 📝 License

This project is for educational and demonstration purposes.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your own use!
