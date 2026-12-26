HOW TO ADD IMAGES & VIDEOS TO YOUR WEBSITE

1. Open the "images" folder. Inside, there is one folder for each section:
   - 1-video-editing
   - 2-graphic-design
   - 3-motion-graphics
   - 4-photography
   - 5-videography
   - 6-2d-animation
   - 7-3d-animation
   - 8-3d-modeling
   - 9-traditional-art

2. Drag and drop your images or videos into the matching folder.
   - Images: .jpg, .jpeg, .png, .gif, .webp, .avif, .svg
   - Videos: .mp4, .webm, .mov, .m4v
   Tip: The file name becomes the title on the website!
   Example: "esports-poster.jpg" shows up as "Esports poster".

3. Double-click "update-site.bat" (or press Ctrl+Shift+B in VS Code).
   This automatically updates js/works.js with everything inside images/.

4. Refresh your browser (or open index.html with Live Server) to see your new work!

OTHER EDITS
- HIDE THE PREVIEW BOXES: in js/main.js set SHOW_PREVIEW=false.
- CHANGE TEXT OR CONTACT DETAILS: index.html
- CHANGE COLOURS: top of css/style.css (--bg, --ink, --red). Dark colours appear twice; change both.
- PHONE LAYOUT: the @media(max-width:700px) blocks in css/style.css.
- ABOUT ME BOOK: open the "about" folder.
  Each folder (page-1, page-2, page-3...) is one page of the book.
  Edit text.txt inside it: Line 1 = Heading, the rest = page text.
  Drop any image into a page folder to show a picture on that page.
  Copy a folder and name it page-7, page-8, etc. to add more pages.
  Then double-click update-site.bat (or press Ctrl+Shift+B in VS Code).
- PUT IT ONLINE: upload the whole folder (including images/ and js/works.js) to Netlify or GitHub Pages.
