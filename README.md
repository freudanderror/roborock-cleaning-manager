# Roborock Cleaning Manager (RCM)

A Home Assistant **dashboard card** (Lovelace) for Roborock robot vacuums using the core [Roborock integration](https://www.home-assistant.io/integrations/roborock/).

> This is a frontend card, not an integration. It builds on the core Roborock integration.

<!-- -->

> **Heads-up:** This card was vibe coded. It is a simple cleaning control shared for everyone who needs one. It's a small hobby project, not a polished product. Issues and pull requests are welcome.

- Animated status picture (docked, cleaning, returning, paused, idle, error)
- Room selection with checkboxes, cleaned in the configured order
- Suction level and any select setting of the device (e.g. mop mode, mop intensity)
- Number of passes (1–3)
- Start, pause/resume and return to dock
- **Setup assistant** in the visual editor: reads rooms, suction levels and settings from the vacuum and stores your choice in the card configuration

![Preview](docs/preview.png)

## Requirements

- Home Assistant 2025.4 or newer
- A vacuum set up with the core Roborock integration and a saved map

## Installation

### HACS (custom repository)

1. HACS → three-dot menu → **Custom repositories**
2. Repository: `https://github.com/freudanderror/roborock-cleaning-manager`, type: **Dashboard**
3. Download **Roborock Cleaning Manager** and reload the browser

### Manual

1. Copy `dist/roborock-cleaning-manager.js` to `/config/www/`
2. Settings → Dashboards → three-dot menu → **Resources** → add `/local/roborock-cleaning-manager.js` as JavaScript module

## Setup assistant

Add the card via **Add card → Roborock Cleaning Manager**. The editor guides you through five steps:

1. **Vacuum** – pick the vacuum entity
2. **Rooms** – *Load rooms from vacuum* calls `roborock.get_maps` and lists all segments. Rename rooms, hide them, mark them as pre-selected or change the order. Rooms can also be added manually by segment ID.
3. **Suction levels** – choose which levels are offered and set a default
4. **Additional settings** – all `select` entities of the same device are listed (mop mode, mop intensity, …). Enable the ones you want and set defaults.
5. **Display** – status picture and passes on/off

Everything is saved in the card configuration, no extra helpers are needed.

## Configuration

| Option | Type | Description |
|---|---|---|
| `entity` | string | **Required.** Vacuum entity |
| `name` | string | Card title, defaults to the entity name |
| `rooms` | list | `id` (segment ID), `name`, optional `hide: true`, `preselect: true` |
| `fan_speeds` | list | Suction levels to offer, defaults to all |
| `selects` | list | `select` entities to show |
| `defaults` | map | Default values: `fan_speed`, `repeat`, or a select entity ID |
| `show_image` | bool | Show status picture (default `true`) |
| `show_repeat` | bool | Show passes (default `true`) |
| `images` | map | Own pictures per state, see below |

```yaml
type: custom:roborock-cleaning-manager
entity: vacuum.my_vacuum
rooms:
  - id: 16
    name: Kitchen
    preselect: true
  - id: 17
    name: Hallway
selects:
  - select.my_vacuum_mop_mode
defaults:
  fan_speed: balanced
  select.my_vacuum_mop_mode: standard
```

### Own pictures

Any image URL (PNG, GIF, SVG, WebP) can replace the built-in animations. Missing states fall back to the built-in pictures.

```yaml
images:
  docked: /local/vacuum/docked.svg
  cleaning: /local/vacuum/cleaning.svg
  returning: /local/vacuum/returning.svg
  paused: /local/vacuum/paused.svg
  error: /local/vacuum/error.svg
```

## How it works

| Action | Service |
|---|---|
| Rooms selected | `vacuum.send_command` with `app_segment_clean` (`segments`, `repeat`) |
| No room selected | `vacuum.start` |
| Suction level | `vacuum.set_fan_speed` |
| Additional settings | `select.select_option` |

Settings are only sent when they differ from the current value, right before the start.

## Notes

- The Roborock integration polls about every 30 seconds, so state changes can take a moment to show.
- Passes only apply to room cleaning.

## Disclaimer

This is a community project and not affiliated with or endorsed by Roborock. All product names are trademarks of their respective owners.

## License

MIT
