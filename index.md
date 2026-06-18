---
title: Home
layout: default
---

<div style="background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(139, 92, 246, 0.1)); padding: 2rem; border-radius: 12px; margin-bottom: 2rem; border: 2px solid var(--border-color);">
    <h2 style="margin-top: 0; color: var(--primary-color); border: none; padding: 0;">👋 Welcome to the SyrveFront API documentation!</h2>
    <p style="font-size: 1.125rem; margin-bottom: 0;">
        Here you will find all the necessary information for developing plugins and integrations with the SyrveFront POS software.
    </p>
</div>

## 🚀 Quick Start

<div style="background: var(--bg-tertiary); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0;">
    <ol style="margin: 0; padding-left: 1.5rem;">
        <li style="margin: 0.75rem 0;">
            <strong>Learn the basics:</strong> Familiarize yourself with the <a href="{{ site.baseurl }}/intro.html">introduction</a> and <a href="{{ site.baseurl }}/licensing.html">licensing</a>
        </li>
        <li style="margin: 0.75rem 0;">
            <strong>Choose an API version:</strong> We recommend starting with <a href="https://syrve.github.io/front.api.sdk/v9/">V9 (current)</a> or <a href="https://syrve.github.io/front.api.sdk/v10/">V10 (preview)</a>
        </li>
        <li style="margin: 0.75rem 0;">
            <strong>Install the SDK:</strong> Download the <a href="https://github.com/syrve/front.api.sdk">SyrveFront API SDK</a> from GitHub
        </li>
        <li style="margin: 0.75rem 0;">
            <strong>Start development:</strong> Create your first plugin using examples from the documentation
        </li>
        <li style="margin: 0.75rem 0;">
            <strong>Stay updated:</strong> Read the <a href="{{ site.baseurl }}/changelog.html">changelog</a> for the latest information on updates
        </li>
    </ol>
</div>

## 📚 Documentation Sections

- **[Introduction]({{ site.baseurl }}/intro.html)** — core concepts and architecture of the API
- **[Licensing]({{ site.baseurl }}/licensing.html)** — information on plugin licensing
- **[Versioning]({{ site.baseurl }}/versioning.html)** — API versioning policy
- **[Debugging]({{ site.baseurl }}/debugging.html)** — debugging tools and methods
- **[Changelog]({{ site.baseurl }}/changelog.html)** — API change history

## 📰 Latest Updates

<div style="background: linear-gradient(135deg, rgba(227, 30, 36, 0.05), rgba(255, 77, 82, 0.05)); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0; border-left: 4px solid var(--primary-color);">
    {% for post in site.posts limit:5 %}
    <div style="{% if forloop.last %}margin-bottom: 0;{% else %}margin-bottom: 1.25rem; padding-bottom: 1.25rem; border-bottom: 1px solid var(--border-color);{% endif %}">
        <div style="display: flex; align-items: baseline; gap: 0.75rem; margin-bottom: 0.5rem;">
            <span style="color: var(--text-muted); font-size: 0.875rem; white-space: nowrap;">{{ post.date | date: "%-d.%m.%Y" }}</span>
            <a href="{{ site.baseurl }}{{ post.url }}" style="font-weight: 600; color: var(--text-primary); text-decoration: none; flex: 1;">{{ post.title }}</a>
        </div>
        <div style="color: var(--text-secondary); font-size: 0.9rem; line-height: 1.5;">
            {{ post.excerpt | strip_html | truncatewords: 20 }}
        </div>
    </div>
    {% endfor %}
    <div style="margin-top: 1.5rem; text-align: center;">
        <a href="{{ site.baseurl }}/changelog.html" style="display: inline-block; background: var(--primary-color); color: white; padding: 0.75rem 1.5rem; border-radius: var(--radius-md); text-decoration: none; font-weight: 600; transition: var(--transition);">
            📋 View all changes ({{ site.posts.size }})
        </a>
    </div>
</div>

## 🎯 About SyrveFront API

**SyrveFront** is a point of sale software that is part of the **SyrveRms** product. The application supports extending functionality through plugins.

Using a special application programming interface (API), you can:

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin: 2rem 0;">
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--primary-color);">
        <h3 style="margin-top: 0; color: var(--primary-color); font-size: 1.25rem;">🔧 Modify behavior</h3>
        <p style="margin-bottom: 0;">Customize the application's operation in specific scenarios and business processes</p>
    </div>
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--secondary-color);">
        <h3 style="margin-top: 0; color: var(--secondary-color); font-size: 1.25rem;">🖨️ Extend printing</h3>
        <p style="margin-bottom: 0;">Supplement receipts with custom information during printing</p>
    </div>
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--accent-color);">
        <h3 style="margin-top: 0; color: var(--accent-color); font-size: 1.25rem;">📺 Customer Display</h3>
        <p style="margin-bottom: 0;">Duplicate the order composition on a second monitor for the customer</p>
    </div>
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--success-color);">
        <h3 style="margin-top: 0; color: var(--success-color); font-size: 1.25rem;">🔌 Integrations</h3>
        <p style="margin-bottom: 0;">Connect external order reception systems (websites, mobile applications)</p>
    </div>
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--warning-color);">
        <h3 style="margin-top: 0; color: var(--warning-color); font-size: 1.25rem;">📊 Analytics</h3>
        <p style="margin-bottom: 0;">Collect statistics and build your own reports</p>
    </div>
    <div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); border-left: 4px solid var(--info-color);">
        <h3 style="margin-top: 0; color: var(--info-color); font-size: 1.25rem;">💳 Payment Systems</h3>
        <p style="margin-bottom: 0;">Connect external payment systems and terminals</p>
    </div>
</div>

## 📖 API Reference

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin: 1.5rem 0;">
    <a href="https://syrve.github.io/front.api.sdk/v8/" style="background: var(--bg-secondary); padding: 1.25rem; border-radius: var(--radius-md); text-align: center; text-decoration: none; border: 2px solid var(--border-color); transition: var(--transition); display: block;">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📗</div>
        <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">Version 8</div>
        <div style="font-size: 0.875rem; color: var(--text-muted);">Deprecated</div>
    </a>
    <a href="https://syrve.github.io/front.api.sdk/v9/" style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); padding: 1.25rem; border-radius: var(--radius-md); text-align: center; text-decoration: none; border: 2px solid var(--primary-color); transition: var(--transition); display: block; box-shadow: var(--shadow-md);">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📘</div>
        <div style="font-weight: 600; color: white; margin-bottom: 0.25rem;">Version 9</div>
        <div style="font-size: 0.875rem; color: rgba(255,255,255,0.9);">⭐ Current</div>
    </a>
    <a href="https://syrve.github.io/front.api.sdk/v10/" style="background: var(--bg-secondary); padding: 1.25rem; border-radius: var(--radius-md); text-align: center; text-decoration: none; border: 2px solid var(--accent-color); transition: var(--transition); display: block;">
        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📙</div>
        <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">Version 10</div>
        <div style="font-size: 0.875rem; color: var(--accent-color);">🚀 Preview</div>
    </a>
</div>

## 💬 Support and Contacts

<div style="background: var(--bg-secondary); padding: 1.5rem; border-radius: var(--radius-md); margin: 1.5rem 0;">
    <p style="margin: 0 0 1rem 0;">
        <strong>Need help?</strong> We are always ready to answer your questions:
    </p>
    <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
        <div>
            📧 <strong>Email:</strong> <a href="mailto:github@syrve.com">github@syrve.com</a>
        </div>
        <div>
            🌐 <strong>Help Center:</strong> <a href="https://en.syrve.help/articles/#!api/getting-started-api">help.syrve.com</a>
        </div>
        <div>
            💻 <strong>GitHub:</strong> <a href="https://github.com/syrve/front.api.sdk">front.api.sdk</a>
        </div>
    </div>
</div>

---

<p style="text-align: center; color: var(--text-muted); font-size: 0.875rem; margin-top: 2rem;">
    <em>The documentation is constantly updated. Last updated: {{ site.time | date: "%d.%m.%Y" }}</em>
</p>