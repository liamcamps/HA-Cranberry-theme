# HA Cranberry theme

A Home Assistant theme for [Bubble Card](https://github.com/Clooos/Bubble-Card) in cranberry, bordeaux, quail, olive and canvas. It has rounded corners and soft shadows, and it follows the light or dark setting of each device.

| Part | Status |
| --- | --- |
| Theme | Ready to try |
| Bubble Card module | Ready to try |
| Four tiles beside the hero, dashboard with rooms and pop-ups | To do |
| Hero card | Ready to try, in [HA-Cranberry-cards](https://github.com/liamcamps/HA-Cranberry-cards) |

## Install

You need HACS and Bubble Card first.

### 1. The theme

1. In HACS, open the menu at the top right and choose **Custom repositories**.
2. Add `https://github.com/liamcamps/HA-Cranberry-theme` with type **Theme**, then download it.
3. Check that `configuration.yaml` has these lines, and restart Home Assistant if you had to add them:

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```

4. Open your profile (your name at the bottom left), choose **Cranberry** as the theme and set the mode to **Auto**.

### 2. The Bubble Card module

This gives active cards light text and the right icon colours. Without it, the text on a cranberry card is too dark in light mode.

1. Install [Bubble Card Tools](https://github.com/Clooos/Bubble-Card-Tools), which stores modules.
2. Edit any Bubble Card, open **Modules** and import the contents of `bubble-modules/cranberry.yaml`.
3. Turn on **All cards** for the Cranberry module.

### 3. Lucide icons

Add `https://github.com/karlis-vagalis/hass-lucide-icons` in HACS as an **Integration**. Icons are then written as `lucide:sofa`.

## Files

- `themes/cranberry.yaml`: the theme
- `bubble-modules/cranberry.yaml`: the Bubble Card module
- `design/project/`: the source of every design screen. The chosen design is the "Final design" page in `canvas.json`.

## Colours

| Colour | Hex |
| --- | --- |
| Cranberry | `#591E21` |
| Bordeaux | `#28100C` |
| Quail | `#7D8689` |
| Olive | `#51471B` |
| Canvas | `#E3DDCF` |
