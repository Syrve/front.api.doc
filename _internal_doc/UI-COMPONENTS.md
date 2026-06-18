# Examples of Using the New Design

This file contains examples of various UI components that you can use in your markdown files.

## 🎨 Color Blocks with Information

### Information Block
```html
<div style="background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(139, 92, 246, 0.1)); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0; border-left: 4px solid var(--primary-color);">
    <strong>💡 Tip:</strong> Important information goes here
</div>
```

### Warning
```html
<div style="background: rgba(245, 158, 11, 0.1); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0; border-left: 4px solid #f59e0b;">
    <strong>⚠️ Attention:</strong> Important warning for users
</div>
```

### Success
```html
<div style="background: rgba(16, 185, 129, 0.1); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0; border-left: 4px solid var(--success-color);">
    <strong>✅ Done:</strong> Operation completed successfully
</div>
```

### Error
```html
<div style="background: rgba(239, 68, 68, 0.1); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0; border-left: 4px solid #ef4444;">
    <strong>❌ Error:</strong> Description of the problem
</div>
```

## 📊 Feature Cards

```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary-color);">
        <h3 style="margin-top: 0; color: var(--primary-color);">Title</h3>
        <p style="margin-bottom: 0;">Feature description</p>
    </div>
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--secondary-color);">
        <h3 style="margin-top: 0; color: var(--secondary-color);">Title 2</h3>
        <p style="margin-bottom: 0;">Feature description 2</p>
    </div>
</div>
```

## 🔘 Buttons and Links

### Card Button
```html
<a href="#" style="display: inline-block; background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); color: white; padding: 1rem 2rem; border-radius: var(--radius-md); text-decoration: none; font-weight: 600; box-shadow: var(--shadow-md); transition: var(--transition);">
    Click here
</a>
```

### Version Cards
```html
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1.5rem 0;">
    <a href="#" style="background: var(--bg-secondary); padding: 1.25rem; border-radius: var(--radius-md); text-align: center; text-decoration: none; border: 2px solid var(--border-color); transition: var(--transition); display: block;">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📘</div>
        <div style="font-weight: 600; color: var(--text-primary);">Version X</div>
        <div style="font-size: 0.875rem; color: var(--text-muted);">Status</div>
    </a>
</div>
```

## 📋 Step Lists

```html
<div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0;">
    <ol style="margin: 0; padding-left: 1.5rem;">
        <li style="margin: 0.75rem 0;">
            <strong>Step 1:</strong> Description of the first step
        </li>
        <li style="margin: 0.75rem 0;">
            <strong>Step 2:</strong> Description of the second step
        </li>
        <li style="margin: 0.75rem 0;">
            <strong>Step 3:</strong> Description of the third step
        </li>
    </ol>
</div>
```

## 💼 Contact Block

```html
<div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0;">
    <p style="margin: 0 0 1rem 0;">
        <strong>Contacts:</strong>
    </p>
    <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
        <div>
            📧 <strong>Email:</strong> <a href="mailto:example@example.com">example@example.com</a>
        </div>
        <div>
            🌐 <strong>Website:</strong> <a href="#">example.com</a>
        </div>
    </div>
</div>
```

## 🎯 Highlights (Highlighted Blocks)

```html
<div style="background: linear-gradient(135deg, rgba(37, 99, 235, 0.05), rgba(139, 92, 246, 0.05)); padding: 2rem; border-radius: 12px; margin: 2rem 0; border: 2px solid var(--border-color);">
    <h2 style="margin-top: 0; color: var(--primary-color); border: none; padding: 0;">Important Information</h2>
    <p style="font-size: 1.125rem; margin-bottom: 0;">
        Text of important message or announcement
    </p>
</div>
```

## 📊 Comparison Table

```html
<table style="width: 100%; margin: 1.5rem 0;">
    <thead>
        <tr>
            <th>Feature</th>
            <th>V7</th>
            <th>V8</th>
            <th>V9</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td><strong>Plugin Support</strong></td>
            <td>✅</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
        <tr>
            <td><strong>New Feature</strong></td>
            <td>❌</td>
            <td>✅</td>
            <td>✅</td>
        </tr>
    </tbody>
</table>
```

## 🏷️ Tags

Tags are automatically styled, just add them in the frontmatter:

```yaml
---
title: Page Title
tags: [api, plugin, v8]
---
```

## 📝 Code with Header

```html
<div style="margin: 1.5rem 0;">
    <div style="background: var(--bg-tertiary); padding: 0.75rem 1rem; border-radius: var(--radius-md) var(--radius-md) 0 0; font-weight: 600; color: var(--text-primary);">
        Program.cs
    </div>
    <pre style="margin: 0; border-radius: 0 0 var(--radius-md) var(--radius-md);"><code>
public class MyPlugin : IPlugin
{
    // Your code here
}
    </code></pre>
</div>
```

## 🎨 Color CSS Variables

Available variables for use:

- `var(--primary-color)` - Main blue color
- `var(--secondary-color)` - Secondary blue
- `var(--accent-color)` - Accent purple
- `var(--success-color)` - Green for success
- `var(--bg-color)` - Main background
- `var(--bg-secondary)` - Secondary background
- `var(--bg-tertiary)` - Tertiary background
- `var(--text-primary)` - Primary text
- `var(--text-secondary)` - Secondary text
- `var(--text-muted)` - Muted text
- `var(--border-color)` - Border color
- `var(--radius-sm)` - Small radius (6px)
- `var(--radius-md)` - Medium radius (8px)
- `var(--radius-lg)` - Large radius (12px)
- `var(--shadow-sm)` - Small shadow
- `var(--shadow-md)` - Medium shadow
- `var(--shadow-lg)` - Large shadow
- `var(--transition)` - Standard transition

## 💡 Usage Tips

1. **Use CSS variables** instead of hardcoded colors for compatibility with dark mode
2. **Add emojis** for visual appeal (but in moderation)
3. **Group content into cards** for better readability
4. **Use gradients** to highlight important blocks
5. **Add interactivity** with hover effects