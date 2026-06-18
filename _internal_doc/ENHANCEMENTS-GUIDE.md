# Instructions for Activating Additional Features

## 📦 What's Included

The file `assets/js/enhancements.js` contains additional features to improve UX:

1. **Theme Switcher (Light/Dark)** - A button to toggle between light and dark themes
2. **Smooth Scrolling** - Smooth animation when navigating to anchors
3. **Scroll to Top Button** - Quick return to the top of the page
4. **Code Copy Button** - Button for copying code in code blocks
5. **Active Section Highlighting** - Highlighting the current page in navigation
6. **Quick Search (Ctrl+K)** - Hotkey to focus on search
7. **Table of Contents** - Automatic TOC creation for long articles
8. **Reading Progress** - Scroll progress indicator
9. **Lazy Loading** - Deferred loading of images
10. **Update Notifications** - Reminders about new changes

## 🚀 How to Activate

### Option 1: Add to default.html (recommended)

Add before the closing tag `</body>` in the file `_layouts/default.html`:

```html
<script src="{{ site.baseurl }}/assets/js/enhancements.js"></script>
```

### Option 2: Selective Activation

If you want to activate only certain features, create your script:

```html
<script src="{{ site.baseurl }}/assets/js/enhancements.js"></script>
<script>
    // Activate only the needed functions
    document.addEventListener('DOMContentLoaded', () => {
        initThemeToggle();
        initScrollToTop();
        initCodeCopy();
    });
</script>
```

## ⚙️ Function Configuration

### Changing Button Positions

In the file `enhancements.js`, find the corresponding functions and change the styles:

```javascript
// Example: move the theme button to the bottom left corner
toggleButton.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 2rem;  // Was: right: 2rem
    ...
`;
```

### Disabling Notifications

Comment out the call at the end of the file:

```javascript
document.addEventListener('DOMContentLoaded', () => {
    // ...
    // initUpdateNotification(); // Disabled
});
```

### Changing Notification Interval

In the `initUpdateNotification` function, change the value:

```javascript
if (!lastVisit || (currentTime - parseInt(lastVisit)) > 604800000) { // 7 days instead of 24 hours
    ...
}
```

## 🎨 Activating Dark Theme

### Option 1: Automatic (System)

Add to the `<head>` of the file `default.html`:

```html
<link rel="stylesheet" href="{{ site.baseurl }}/assets/css/dark-theme.css">
```

The dark theme activates automatically if the user's system has a dark theme set.

### Option 2: Manual with Switch

1. Add the script `enhancements.js`
2. The function `initThemeToggle()` will automatically create the toggle button
3. The selection is saved in localStorage

## 📱 Mobile Adaptation

All features automatically adapt to mobile devices. For additional configuration, add media queries:

```javascript
if (window.innerWidth < 768) {
    // Special logic for mobile devices
    toggleButton.style.bottom = '1rem';
    toggleButton.style.right = '1rem';
}
```

## 🔧 Advanced Configuration

### Adding Custom Functions

You can add your functions in `enhancements.js`:

```javascript
// Your custom function
function myCustomFunction() {
    console.log('My function is working!');
    // Your code here
}

// Don't forget to add to initialization
document.addEventListener('DOMContentLoaded', () => {
    // ... existing functions
    myCustomFunction();
});
```

### Integration with Google Analytics

```javascript
// Tracking clicks on the code copy button
button.addEventListener('click', () => {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'code_copy', {
            'event_category': 'engagement',
            'event_label': 'Code Snippet'
        });
    }
    // ... remaining code
});
```

## 🐛 Debugging

To check the functionality, open the browser console (F12) and enter:

```javascript
// Check if the script is loaded
console.log('enhancements.js loaded:', typeof initThemeToggle !== 'undefined');

// Check the saved theme
console.log('Current theme:', localStorage.getItem('theme'));

// Check the last visit
console.log('Last visit:', new Date(parseInt(localStorage.getItem('lastVisit'))));
```

## ⚡ Performance

All functions are optimized for performance:

- **Debouncing** for scroll events
- **IntersectionObserver** for lazy loading
- **LocalStorage** for caching settings
- **CSS transitions** instead of JavaScript animations

## 🔐 Security

Scripts do not:
- Collect personal data
- Send data to external servers
- Use cookies (only localStorage)
- Require additional permissions

## 📝 Usage Examples

### Example 1: Minimal Configuration

```html
<!-- In default.html before </body> -->
<script>
    // Only basic functions
    document.addEventListener('DOMContentLoaded', () => {
        initSmoothScroll();
        initScrollToTop();
        initActiveNavHighlight();
    });
</script>
```

### Example 2: Full Configuration

```html
<!-- In default.html before </body> -->
<script src="{{ site.baseurl }}/assets/js/enhancements.js"></script>
<!-- All functions are activated automatically -->
```

### Example 3: Custom Configuration

```html
<script src="{{ site.baseurl }}/assets/js/enhancements.js"></script>
<script>
    document.addEventListener('DOMContentLoaded', () => {
        // Basic functions
        initThemeToggle();
        initSmoothScroll();
        initCodeCopy();

        // Only for articles (pages with a lot of text)
        if (document.querySelector('article').textContent.length > 5000) {
            initTableOfContents();
            initReadingProgress();
        }
    });
</script>
```

## 📊 Recommended Configuration

For documentation, it is recommended to activate:

✅ **Mandatory:**
- `initSmoothScroll()` - Improves navigation
- `initCodeCopy()` - Convenient for developers
- `initActiveNavHighlight()` - Helps orientation

✅ **Recommended:**
- `initThemeToggle()` - Comfort for the eyes
- `initScrollToTop()` - Navigation convenience
- `initQuickSearch()` - Quick access to search

⚠️ **Optional:**
- `initTableOfContents()` - For long articles
- `initReadingProgress()` - For blogs/long texts
- `initUpdateNotification()` - May annoy frequent visitors

## 🔄 Updates

When updating `enhancements.js`:

1. Save a backup copy of the current file
2. Update the file
3. Test functionality in a test environment
4. Clear the browser cache (Ctrl+Shift+R)

## 💡 Tips

1. **Test on different browsers** - Chrome, Firefox, Safari, Edge
2. **Check on mobile** - iOS Safari, Android Chrome
3. **Use the developer console** - to identify errors
4. **Gather feedback** - from documentation users

## 📞 Support

If you encounter issues:
1. Check the browser console for errors
2. Ensure the file path is correct
3. Verify that Jekyll is building the site correctly
4. Refer to Jekyll documentation for working with assets

---

**Version:** 1.0
**Compatibility:** Modern browsers (ES6+)
**Dependencies:** None (vanilla JavaScript)