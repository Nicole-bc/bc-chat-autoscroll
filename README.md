# BC Chat Auto-Scroll

A small script for [Bondage Club](https://www.bondageprojects.com/) that keeps the chat scrolled down to the newest message. If your chat stopped scrolling on its own, this fixes it.

- Scrolls down automatically when a new message arrives
- Stops following if you scroll up to read older messages, and starts again when you scroll back to the bottom
- Keeps working when you change rooms
- Does not change the game, send anything, or touch other players. It only moves the scroll position of your own chat view

You do **not** need Tampermonkey, FUSAM or any other addon loader. A normal browser bookmark is enough.

---

## Load it with a bookmark (no addon needed)

### 1. Copy this line

```
javascript:(function(){if(window.__bcAutoScrollLoaded)return;window.__bcAutoScrollLoaded=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/Nicole-bc/bc-chat-autoscroll@V1.0/bc-chat-autoscroll.user.js';document.head.appendChild(s)})();
```

Copy the whole line, starting with `javascript:` and ending with `;`.

### 2. Make a bookmark with it

**Chrome / Edge / Brave**
1. Show the bookmarks bar with `Ctrl+Shift+B` (`Cmd+Shift+B` on Mac).
2. Right-click the bar and choose **Add page...**
3. Name: `BC Auto-Scroll`
4. URL: paste the line from step 1, then save.

**Firefox**
1. Show the bookmarks toolbar with `Ctrl+Shift+B`.
2. Right-click the toolbar and choose **Add Bookmark...**
3. Name: `BC Auto-Scroll`
4. URL: paste the line from step 1, then save.

**Safari (Mac)**
1. Bookmark any page (`Cmd+D`).
2. Open the bookmarks editor (`Cmd+Option+B`), right-click the new bookmark and choose **Edit Address**.
3. Replace the address with the line from step 1.

If your browser will not let you paste into the URL field, bookmark any page first, then edit that bookmark and replace its URL.

### 3. Use it

1. Open Bondage Club and log in.
2. Click the **BC Auto-Scroll** bookmark once.
3. Join a room and send a message. The chat should now follow new messages.

You have to click the bookmark again every time you reload the page. Changing rooms is fine and does not need another click. Clicking it twice does no harm.

---

## Troubleshooting

- **Nothing happens when I click the bookmark.** Make sure you copied the entire line, including `javascript:` at the start. Some browsers remove that prefix when pasting into the address bar, but it must be there in the bookmark's URL field.
- **The chat still does not scroll.** Click the bookmark after the game has fully loaded. If it still fails, another addon may be interfering. Try disabling your other BC addons one by one.
- **It does not work on my phone.** Mobile browsers often ignore `javascript:` bookmarks when tapped in the bookmarks list. On Chrome for Android you can type the bookmark's name into the address bar and pick it from the suggestions. On iOS this is hard to set up, so a desktop browser is recommended.
- **I get an error or a blank result.** Open the script link directly in your browser. You should see the script's code. If you do not, the link may be wrong or the file unavailable.

  `https://cdn.jsdelivr.net/gh/Nicole-bc/bc-chat-autoscroll@V1.0/bc-chat-autoscroll.user.js`

---

## Alternative: Tampermonkey / Violentmonkey

If you already use a userscript manager, you can install the script so it runs automatically and you never need to click anything:

1. Install [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Open the raw script file: [bc-chat-autoscroll.user.js](https://raw.githubusercontent.com/Nicole-bc/bc-chat-autoscroll/V1.0/bc-chat-autoscroll.user.js)
3. Click **Install** when the manager asks.

---

## Safety note

A bookmark like this runs code from the link it points to, on the page you click it on. This one loads a fixed version (`V1.0`) of the script from this repository, so its code cannot change without the link changing. Only use bookmarks from sources you trust, and you can read the script yourself in [bc-chat-autoscroll.user.js](bc-chat-autoscroll.user.js) before using it.

## Updates

New versions are published as new tags (for example `V1.1`). To update, replace `@V1.0` in your bookmark with the new version.
