# Learn & Build: HTML + CSS

Study one stage at a time. Open index.html and css/style.css side by side. First observe, then edit, run, inspect and explain. Keep your Git commits honest: they should record your actual changes.

## 1. HTML document & semantic structure
**Concept:** HTML defines content and structure. The head describes the document; the body contains visible content. Semantic elements describe purpose: header, nav, main, section, article, footer. A class may be reused; IDs should be unique in the document.

**Find in code:** index.html, navigation, hero, individual project articles.
**Build challenge:** add a new section for learning goals with a descriptive heading. Add its navigation anchor.
**Interview:** Why semantic HTML? It improves programmatic structure, accessibility and maintainability. Does HTML5 doctype load a library? No, it requests standards-mode rendering.
**Tricky:** title is the browser tab/document title, h1 is a visible section heading. heading levels convey structure, not font size.

## 2. Anchors, attributes, assets and links
**Concept:** href points to a URL or fragment; src loads a resource; alt provides a text alternative for informative images. Relative paths are resolved against the document's location.
**Find:** #projects, css/style.css, assets/favicon.svg and profile links.
**Build:** add a confirmed project URL and later a public-safe resume link.
**Interview:** What is target="_blank"? Opens a new browsing context, usually a tab. rel="noopener noreferrer" helps isolate the opener and suppress the referrer.
**Tricky:** href="#skills" works without JavaScript because the browser navigates to a matching ID.

## 3. CSS selectors, cascade and variables
**Concept:** Selectors choose elements; declarations set property values. The cascade resolves competing declarations using origin, importance, layers, specificity and order. Custom properties reuse design values.
**Find:** :root, .project-card, .nav-links a:hover.
**Build:** change --mint and --teal; observe all dependent sections. Compare .project-card and article rules.
**Interview:** Class vs ID specificity? ID selectors usually have higher specificity than class selectors within the same cascade context. What about inline style? It usually outranks ordinary author selectors, but important declarations and cascade rules still matter.
**Tricky:** Inheritance only applies to inherited properties or explicit inherit. Margin does not normally inherit.

## 4. Box model and units
**Concept:** Every box has content, padding, border and margin. border-box includes padding and border in declared width/height. rem relates to root font size; percentages depend on the relevant containing context.
**Find:** .container, .project-body, .button, universal box-sizing.
**Build:** change padding on a project card, compare the computed sizes in DevTools.
**Interview:** A 200px content-box with 20px padding and 2px border on both sides has 244px border-box width. With border-box and width 200px, its border-box width remains 200px.

## 5. Flexbox
**Concept:** One-dimensional layout on a main and cross axis. justify-content aligns along the main axis; align-items along the cross axis.
**Find:** .nav, .actions, .tags, .next-project.
**Build:** experiment with flex-direction: column and justify-content: space-between. Add a long technology tag and observe flex-wrap.
**Tricky:** justify-content is not always horizontal; direction changes the main axis.

## 6. CSS Grid
**Concept:** Grid places items in rows and columns. fr distributes available space; gap creates spacing. minmax(0,1fr) helps equal columns shrink without intrinsic minimum overflow.
**Find:** .hero-layout, .project-grid, .skills-grid.
**Build:** change projects to two columns at desktop and see mobile override it.
**Interview:** Grid is useful for two-dimensional page layout; flexbox works well for arranging elements along one axis.

## 7. Positioning and visual effects
**Concept:** relative positions an element relative to itself and can establish a containing block; absolute positioning removes an element from normal flow; sticky switches between normal and constrained sticky positions. transform alters visual position; transition animates property changes.
**Find:** .site-header, .avatar-panel, .float-tag, .project-card:hover.
**Build:** reposition a floating technology tag. Modify hover translation, then enable reduced-motion in DevTools.
**Tricky:** absolute positioning does not reserve layout space. Excessive z-index cannot escape an ancestor stacking context automatically.

## 8. Responsive design
**Concept:** Fluid widths, CSS Grid, wrapping, clamp() and media queries adapt layouts. Viewport meta enables a mobile device-width viewport.
**Find:** css/responsive.css. Project grid becomes two columns and then one.
**Build:** test widths 360, 768, 1024 and 1440. Look for horizontal scrolling, readability, overlap and accessible navigation.
**Interview:** Media queries are conditional style rules; they do not require JS. A mobile-first design often uses min-width, while this project uses max-width to adapt its desktop base.

## 9. Accessibility and SEO
**Concept:** Use headings in logical order, link names, keyboard focus, skip links and readable color contrast. Use descriptive page metadata.
**Find:** lang, description, skip-link, :focus-visible, aria-label, prefers-reduced-motion.
**Build:** navigate using Tab and Enter; check every anchor. Add meaningful alt text when replacing visual concepts with screenshots.
**Tricky:** A button is normally for an action, a link for navigation. This static portfolio uses links for navigation. Avoid empty href="#" links for missing projects.

## 10. Developer workflow
**Concept:** Git tracks versions locally, GitHub hosts repositories, and Pages serves static files. There is no backend or database here.
**Build:** create a new branch for your own design change, commit, merge and push. Deploy according to README. Test the actual public URL.
**Interview:** git add stages changes; git commit records a local snapshot; git push sends commits to a remote. git pull retrieves and integrates remote changes.

### Suggested honest commit sequence
- Initial portfolio source
- Personalize project details and verified links
- Adjust typography and color system
- Build responsive layout improvements
- Improve keyboard navigation and documentation
- Add final real project screenshots and verified live demo link

## Practice checklist
- [ ] Explain head, body, section, article, class and ID.
- [ ] Add a section without breaking the heading hierarchy.
- [ ] Explain why a fragment anchor does not need JS.
- [ ] Demonstrate box sizing in DevTools.
- [ ] Build a new card with Flexbox and Grid.
- [ ] Test mobile, tablet and desktop widths.
- [ ] Verify all personal claims and public links.
- [ ] Upload your code, write a README and publish via GitHub Pages.
- [ ] Explain the distinction between styling, JS functionality and backend API in an interview.
