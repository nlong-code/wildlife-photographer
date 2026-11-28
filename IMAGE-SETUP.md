# Replace the three animal images before submitting

The project expects these exact local filenames:

- `public/images/wolf.png`
- `public/images/elephant.png`
- `public/images/lion.png`

## Download the source photographs

1. Open each Wikimedia Commons source page linked in `README.md`.
2. Use the file's **Original file** link or download option.
3. Save the files temporarily to your computer.
4. Use an editor such as https://www.remove.bg/ to remove the white/outdoor background.
5. Download/export each result as PNG with transparency.
6. Inspect the result at high zoom. Keep the complete animal, including all legs and feet; restore any fur, tail, or foot accidentally erased.
7. Rename the transparent files exactly `wolf.png`, `elephant.png`, and `lion.png`.
8. In VS Code, replace the files with the same names in `public/images/`. Choose **Replace** if Windows asks.
9. Restart the Vite server if needed (`Ctrl+C`, then `npm run dev`) and check all three animals in the game.

## Important

A white background is not transparency. A JPEG cannot store transparency. The final assets must be PNG files with an alpha channel. The provided Wikimedia Commons wolf file has a white background; the elephant and lion are JPEGs with outdoor backgrounds. The placeholder cutouts currently in the ZIP have not been swapped for the Wikimedia photographs yet.
