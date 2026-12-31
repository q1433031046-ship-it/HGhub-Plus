# HGhub Plus v0.6.2

**[Download Windows x64 ZIP · v0.6.2](https://github.com/q1433031046-ship-it/HGhub-Plus/releases/download/v0.6.2/HGhub-Plus-0.6.2-Windows-x64.zip)**

Extract the archive and run HGhub Plus.exe. The two Source code archives are for developers. HGhub 0.0.11 is the upstream baseline.

[Changelog](CHANGELOG.md)

## Version 0.6.2

- Downloads: choose or create a folder on the first download. Canceling does not start a job. Subsequent downloads use the selected folder, which can be changed in the download manager.
- Video tabs: keep up to 32 tabs per section with locally saved order and selected episodes; playback progress continues to use the local watch record. Tabs are restored when the app reopens without automatically playing; background preparation continues to yield to foreground playback.
- Search: aggregate requests run across up to four sources at once and append results in batches. Aggregate and regular lists share filters, with clearer category groups and paging indicators. Results depend on source capabilities.
- Posters: consistent date, resolution and duration badges; recover missing images or retry in queues, search and lists. A placeholder remains when no usable image is available.
- Timeline previews: fixed delayed thumbnails after playback starts, repeated requests on buffer changes and thumbnails disappearing after roughly three seconds of hovering. Read adjacent HLS segments sequentially to avoid contention for the preview slot. Reuse up to 2 MiB of the active MP4 prefix for up to 120 seconds when possible and reserve playback sessions. Network, provider, range support and codec limits may cause timestamp-only fallback.

Close both clients and back up shared data before upgrading. Retain the separate [0.6.1 installation or download](https://github.com/q1433031046-ship-it/HGhub-Plus/releases/tag/v0.6.1) for rollback.

## Version 0.6.1

- Built-in timeline hover thumbnails are enabled by default and can be disabled in the mod center. Low buffer falls back to a timestamp.
- Adaptive HLS buffering targets roughly five minutes, up to ten when conditions permit, with accurate buffered ranges, up to 90 seconds of back buffer and a 256 MiB soft budget. Actual buffering depends on source, bitrate and network.
- Foreground playback takes priority; background tabs yield and resume automatically. Fixed stalls in prefetch after completed segments, preview contention and preview retry cooldown.
- Short presses of either horizontal arrow now seek five seconds, including the mini-player forward button; holding the arrows still temporarily boosts speed.

Version 0.5.11 prioritizes visible posters in favorites, history and the queue. Failed images can request a fresh reference from the provider or be retried individually. Favorite thumbnails are cached locally by default (300 MB). Clear or disable this cache in Plus settings. Removing a favorite may leave a thumbnail until eviction or clearing.

Version 0.5.10 moves keyboard focus into the queue when you press E and restores it when you close the queue. Category buttons keep their full click area while pressed.

Version 0.5.9 keeps category groups and sources on separate rows. Scroll either row with the mouse wheel. The active item stays visible when speed results reorder the sources or the window shrinks. Tab into a row, move focus with the arrow keys, Home or End, then press Enter or Space to select.

Version 0.5.8 resumes paused videos when you select a title or poster, press Enter in the queue, or choose Play All. This works in both the full and mini player. Switching tabs still preserves pause. Failed covers can be retried individually in categories, search and the queue. Background tabs leave the strip in place. Use the wheel to scroll, arrows to focus, Enter to select and Delete to close. Large plugin media segments now stay binary during transfer.

Version 0.5.7 keeps your latest episode or playlist selection when an earlier lookup finishes late. Queue autoplay resumes paused tabs in both the main and mini player. Switching tabs manually preserves pause.

Version 0.5.6 fixes keyboard selection in long queues, independent list controls, replay of finished items and Escape handling across tabs. Mini player placement now survives track changes and restores for the current session. Episode lookup retries one transient failure. Reload fetches fresh details and looks for the selected episode again.

After seeking with a mouse, playback shortcuts work immediately. The mini player makes room for the queue and returns to its previous position when the queue closes. Returning to a temporarily interrupted queue tab restores continuous playback. Explicit episode lookup checks paginated playlists in turn, up to 32 pages.

The mini player now shares the active tab when the queue advances. Queue rows stay in place when the tab bar appears. Click a poster to play, middle-click to open a background tab, and press Space after selecting a tab to pause or resume. Explicit episode selections carry through to preloading and playback.

Category and search results load roughly one screen ahead, up to two when scrolling quickly. Automatic pagination is limited to two concurrent requests and yields to low playback buffer.

History groups recent playback by date. Filter by title, source, date or completion status. Click a cover to resume or choose restart. Removing an item hides it in Plus. Clearing progress deletes all episode positions for the selected titles in the shared library. Pausing history also pauses local resume updates.

Speed checks continue across pages and reuse recent results for five minutes. Up to three pending tabs warm up one at a time when playback has enough buffer. This contacts the selected sources and may use data. The volume keys adjust by ten percentage points. Up also unmutes.

Middle-click a queue row or select + Tab to open a background tab. Closing the active tab restores the last visited open tab, or returns to the list. With the mini player enabled, switching to search, categories, settings or home keeps playback and pause state. Hover over a clipped poster title to read it in full. Search suggestions stay local unless you opt into online suggestions, which send your input to up to two selected sources. Settings include custom title exclusions. Downloads support direct media and selected unencrypted single-track HLS VOD. Use an NTFS folder. Closing the app cancels unfinished jobs. No source plugins or personal configuration are included.

This release also fixes queue focus after seeking, selection across lists, and late results after clearing speed history or disabling scheduled checks.

Press E for watchlists. Choose a list, use Q to add or remove, and highlight an entry with the arrow keys and press Enter to play. The queue shows recent list latency. Opening Speed enables five-minute polling on first use. Disable polling there, add a network label or clear the last 30 runs. The player displays session throughput, supports horizontal mirroring and can save supported direct files where permitted. Hold either horizontal arrow for a temporary speed boost, and use up/down for volume.

Plugin startup checks and automatic installation are optional. Only trust verified sources. Updates can run third-party code. Pause individual plugins or restore a previous snapshot when available. Rollback pauses automatic updates for that plugin.

Check for Plus releases manually in Settings → About. The upstream version is shown separately.

Unofficial Windows x64 companion build for HGhub 0.0.11. No content providers, subscription lists or user profiles are bundled. This distribution includes a source patch against the pinned upstream revision. See [NOTICE](NOTICE.md), [license](LICENSE), [disclaimer](DISCLAIMER.md) and [mod format](MODS.md).

Back up your profile and close the original client first. Extract the archive to a separate folder. WebView2 is required. Run HGhub Plus.exe. The executable is unsigned. Both clients share local data including favorites and progress. Never run them concurrently. Existing sources are local to your profile. Remove only the directory to uninstall.

Open Speed in the sidebar for automatic list checks and ranked results. Choose custom dates, optionally hide titles marked as AI short dramas, and middle-click covers to add background tabs without starting playback. Mini player behavior is independently configurable.

Go back during playback to keep watching in a floating player. Drag the video to move, drag the upper left corner to resize and double-click to restore. The mini player stays visible on Home until closed. Arrow keys seek +5s / −5s. Open the original page from details or playback when available.

Hover and press Q to queue a card. Use R to rotate and 0 to reset during playback. The mod manager supports local declarative packages, rollback and safe mode. No general-purpose third-party script execution is provided. Noncommercial use only.

API 2 adds in-place filter shortcuts, queue meters and card labels. The manager checks local packages and installed HGhub product versions. Use the source distribution for the SDK and isolated upstream adaptation. New upstream builds require testing before use. Avoid saving API 2 settings from older Plus builds.

Press Q over a card or click its + to queue it; press Q again or click the checkmark to remove it. The active queue item is protected.
