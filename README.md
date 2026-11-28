# Wildlife Photographer Game

**Student:** Norma Long  
**Assignment:** Wildlife Photographer Game  
**Date:** November 24, 2026

## Project overview

This React application is a small wildlife photography game. A randomly selected animal moves from the left side of a savanna scene to the right. The player can take one picture of each animal during its round. A successful picture adds one point and plays a camera shutter MP3. A round is counted only after the animal completes its entire trip across the scene.

## Requirements demonstrated

- React application built with Vite.
- CSS styling and a savanna background image.
- Three separate transparent PNG animal assets: wolf, elephant, and lion.
- An array stores the animal names, image filenames, and short facts.
- Random selection chooses the starting animal and each next-round animal.
- `useState` stores the score, completed rounds, selected animal, position, photo status, message, and running/paused status.
- `useEffect` starts and cleans up the movement interval.
- Camera button plays `public/sounds/camera-shutter.mp3` when a picture is taken.
- Score and completed-round counters appear at the top.
- A reusable `CameraButton` component is included.

## Image sources, creator credits, and licenses

The intended internet-sourced animal photographs for this assignment are the following Wikimedia Commons files. The photographer/creator names and licenses below were checked against each file's Commons description page on November 27, 2026.

| Animal | File title / creator | License | Original source |
|---|---|---|---|
| Maned wolf | *Maned wolf walking in the Serra da Canastra against a white background.png* — Jonathan Wilkins | Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0) | https://commons.wikimedia.org/wiki/File:Maned_wolf_walking_in_the_Serra_da_Canastra_against_a_white_background.png |
| African elephant | *Walking elephant, Samburu National Reserve, Kenya.jpg* — Daniel Case | Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0); the file page also offers GFDL | https://commons.wikimedia.org/wiki/File:Walking_elephant,_Samburu_National_Reserve,_Kenya.jpg |
| African lion | *Lion (Panthera leo) walking on the road (16589982139).jpg* — Bernard DUPONT | Creative Commons Attribution-ShareAlike 2.0 Generic (CC BY-SA 2.0) | https://commons.wikimedia.org/wiki/File:Lion_(Panthera_leo)_walking_on_the_road_(16589982139).jpg |

**Changes required before final submission:** These three source photographs are not all transparent PNGs. The wolf source has a white background (the Commons page also notes that the file was digitally modified using AI software); the elephant and lion are JPEG photographs with outdoor backgrounds. Download each original from its Commons page, remove the background with an image editor that exports transparent PNG, and save the finished cutouts as `wolf.png`, `elephant.png`, and `lion.png` in `public/images/`. Do not save a checkerboard pattern as part of the picture. After background removal, inspect that the full animal, including all visible legs and feet, remains intact.

**Asset packaging status:** The current `public/images/wolf.png`, `elephant.png`, and `lion.png` in this ZIP are the project's previously supplied transparent placeholder cutouts; they have not been replaced with the three Commons photographs. The external image-download service could not be reached while this ZIP was being updated, so the Commons photographs are documented here but are not falsely represented as bundled assets. To finish the requested source-image replacement, download the three files from the source pages above and replace the matching filenames after background removal.

### Required attribution wording

- Maned wolf photograph: Jonathan Wilkins, “Maned wolf walking in the Serra da Canastra against a white background,” Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Maned_wolf_walking_in_the_Serra_da_Canastra_against_a_white_background.png. Background removal/editing is a modification.
- Elephant photograph: Daniel Case, “Walking elephant, Samburu National Reserve, Kenya,” Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Walking_elephant,_Samburu_National_Reserve,_Kenya.jpg. Background removal/editing is a modification.
- Lion photograph: Bernard DUPONT, “Lion (Panthera leo) walking on the road (16589982139),” Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Lion_(Panthera_leo)_walking_on_the_road_(16589982139).jpg. Background removal/editing is a modification.

When distributing modified versions of CC BY-SA material, follow the applicable ShareAlike terms and include the license links. License texts: https://creativecommons.org/licenses/by-sa/3.0/ ; https://creativecommons.org/licenses/by-sa/4.0/ ; https://creativecommons.org/licenses/by-sa/2.0/ .

The savanna background is an original SVG illustration included in `src/assets/savanna-bg.svg`. The shutter sound is a short locally included MP3 sound effect.

## Folder structure

```text
wildlife-photographer/
├── index.html
├── package.json
├── README.md
├── public/
│   ├── images/
│   │   ├── wolf.png
│   │   ├── elephant.png
│   │   └── lion.png
│   └── sounds/
│       └── camera-shutter.mp3
└── src/
    ├── App.js
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   └── savanna-bg.svg
    └── components/
        └── CameraButton.jsx
```

## How to install and run (Windows / VS Code)

1. Download the ZIP file and extract it. Do not try to run the project while it is still inside the ZIP preview.
2. Open Visual Studio Code.
3. Select **File → Open Folder** and choose the extracted `wildlife-photographer` folder.
4. Open **Terminal → New Terminal** in VS Code.
5. Confirm the terminal is in the project folder (the path should end in `wildlife-photographer`).
6. Type `npm install` and press Enter. Wait for the installation to finish.
7. Type `npm run dev` and press Enter.
8. The terminal will show a local address, usually `http://localhost:5173/`. Hold Ctrl and click the address, or copy it into Chrome or Edge.
9. Click **TAKE PHOTO** while an animal is visible. The score should increase once for that animal and the shutter sound should play.
10. Let the animal finish crossing the scene. The completed-round counter should increase and a new random animal should appear.
11. Test **Pause Game**, **Resume Game**, and **Start Over**.

To stop the development server, return to the terminal and press `Ctrl + C`.

## Testing checklist

- [ ] App opens in the browser without a Vite or React error.
- [ ] One of the three animals appears when the game starts.
- [ ] Animal moves from left to right.
- [ ] Camera button adds one point and plays the shutter sound.
- [ ] Camera button cannot add a second point during the same animal's round.
- [ ] Round counter increases after the animal exits the right side.
- [ ] A new animal appears for the next round.
- [ ] Pause and Resume work.
- [ ] Start Over resets score and rounds.
- [ ] Screenshot or screen recording is captured after testing.

## Screenshot / video submission

The instructor asks for a screenshot or video of the application running. After you launch the game in your browser:

- Press **Windows + Shift + S** to capture a screenshot, then save it as `wildlife-game-screenshot.png`.
- Or use **Windows + G** to open Xbox Game Bar and record a short demonstration showing the animal moving, taking a picture, the score changing, and a completed round.

Upload the screenshot/video separately in Canvas along with the project ZIP if Canvas permits multiple files. If Canvas only allows one upload, place the screenshot/video in the project folder and create a new ZIP.
