# HA Cranberry theme

A Home Assistant theme for [Bubble Card](https://github.com/Clooos/Bubble-Card) in cranberry, bordeaux, quail, olive and canvas. It has rounded corners and soft shadows, and it follows the light or dark setting of each device.

![The home page in light mode](images/tablet-light.png)

It works on wall tablets, handheld tablets, desktops and phones. Rooms and the bottom bar open pop-ups.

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
4. Import `bubble-modules/cranberry-tile.yaml` the same way, but leave **All cards** off for this one. It makes the square tiles beside the hero.

### 3. Lucide icons

Add `https://github.com/karlis-vagalis/hass-lucide-icons` in HACS as an **Integration**. Icons are then written as `lucide:sofa`.

### 4. The hero card

Install [HA-Cranberry-cards](https://github.com/liamcamps/HA-Cranberry-cards) in HACS, with type **Dashboard**.

### 5. Test devices (optional)

These let you try the dashboard before you own any devices.

1. Copy `packages/cranberry_test_devices.yaml` to a folder called `packages` in your Home Assistant configuration folder.
2. Add this to `configuration.yaml`. If there already is a `homeassistant:` line, only add the second line under it:

   ```yaml
   homeassistant:
     packages: !include_dir_named packages
   ```

3. Restart Home Assistant.
4. Add the **Local calendar** integration and call the calendar **Family**.

Turn on **Washing** or **Test: water leak** to see the hero change. **Test: back door open** appears after 5 minutes, because the hero waits that long for doors.

### 6. The dashboard

1. Go to **Settings > Dashboards** and add a new, empty dashboard.
2. Open it, choose **Edit dashboard**, then **Raw configuration editor** in the menu.
3. Replace everything there with the contents of `dashboard/cranberry-home.yaml` and save.

From then on you can change everything in the visual editor.

## Switching to your own devices

Edit a card and choose your own entity. Or give your device the entity ID that the dashboard already uses, such as `light.living_room_ceiling`, and it works everywhere at once. Remove that test device from the package first.

These always need your own choice:

- **Weather tile:** it uses `weather.home`.
- **Who is home tile:** it uses `person.person_1` and `person.person_2`. They are in the two buttons and in the name template.

## Files

- `dashboard/cranberry-home.yaml`: the home page with all pop-ups
- `packages/cranberry_test_devices.yaml`: the test devices

- `themes/cranberry.yaml`: the theme
- `bubble-modules/`: the two Bubble Card modules
- `design/project/`: the source of every design screen. The chosen design is the "Final design" page in `canvas.json`.

## Colours

| Colour | Hex |
| --- | --- |
| Cranberry | `#591E21` |
| Bordeaux | `#28100C` |
| Quail | `#7D8689` |
| Olive | `#51471B` |
| Canvas | `#E3DDCF` |
