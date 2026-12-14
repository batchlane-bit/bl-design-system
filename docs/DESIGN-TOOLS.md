# Design tools for all seats

Use free tools and free plans for BatchLane and BL Catalog design work.

## Screen workflow

1. **Wireframe in Excalidraw or tldraw.** Sketch the flow, main screens, and key states. Share the wireframe with the seat building the feature.
2. **Design screens in Penpot.** Keep the working designs in Penpot. Link the relevant boards in the implementation handoff and include responsive layouts, interaction states, and reusable styles or components. See the [Penpot MCP setup](penpot-mcp-setup.md) for Codex access.
3. **Build in `bl-design-system`.** Reuse Tailwind styles backed by `@bl/design-tokens` and shared components from `@bl/ui`. Use shadcn/ui when a shared component needs a new primitive and map it to the existing tokens. Use Storybook to review components and their states in isolation wherever a Storybook is configured.
4. **Check with Playwright screenshots.** Capture the implemented screens at the viewports and states covered by the Penpot design. Compare the screenshots against the Penpot boards and attach the relevant captures to the implementation PR.

## Other design work

| Work | Free tools |
| --- | --- |
| Diagrams | draw.io or Mermaid |
| Social posts | Canva Free |
| Raster images | Photopea, GIMP, or Krita |
| SVG assets | Inkscape |

## Brand and location copy

- BatchLane and BL Catalog are the only brand names. Use those spellings in screens, diagrams, social posts, and exported assets.
- Use **UAE** for where we are based and **Middle East** for our reach. Never use the city name “Dubai” in brand copy.

## BL Catalog Figma export

Keep Figma on free Starter with zero paid seats. The [BL Catalog source file](https://www.figma.com/design/HgINOLUF6y2j1dYU5f29Up/BL-Catalog) stays read-only until it is exported. Continue design work in Penpot after import.

1. Open the Figma source with view access and use **Penpot Exporter** if Figma makes the plugin available in that view. Export the Penpot archive. If the exporter is unavailable or copying and exporting is restricted, ask the file owner to provide the archive while preserving the source. [Penpot Exporter instructions](https://github.com/penpot/penpot-exporter-figma-plugin/wiki/How-to-export-and-import-files-from-Figma-to-Penpot)
2. In the destination project under **BatchLane Design**, open the project menu, choose **Import Penpot files**, and select the exported archive.
3. Open the imported file and compare the main screens, components, fonts, and assets with the Figma source before handing it off.
