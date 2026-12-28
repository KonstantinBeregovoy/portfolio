---
title: 'Dropzone.js: when native file upload is not enough'
description: 'Most of the time, a plain <input type="file"> and native drag-and-drop are enough. Many people still pull in a library when they don''t need one.'
date: 2026-10-02
kind: post
tags: ['frontend', 'accessibility']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7511815552785534976/
featured: false
---

![Native first. Library when the task demands it. When to use input type="file" and when to use Dropzone.js.](images/dropzone-native-file-upload/1.jpg)

Most of the time, a plain `<input type="file">` and native drag-and-drop are enough. Many people still pull in a library when they don't need one. That is a topic for another post.

The real question is different. What do you do when you need something the native approach doesn't give you, and building it yourself will take time? That is when it makes sense to look at what already exists.

One such library is Dropzone.js. It is free and open source, it started in 2012, and it is still one of the most popular in its niche. It helps when you need to implement:

- Previews and progress. Image previews, progress bars, success and error icons. It looks decent without extra styling.
- Upload logic. File queues, chunked uploads, error handling.
- Compatibility. Wide browser support and a fallback that works without JavaScript.
- Flexibility. Translations, themes, a jQuery plugin, several installation options. Everything is customizable.

## My take as a Frontend Lead

Use the native input when you need one or two files, a simple form, or a basic attachment field. It is accessible, it works everywhere, and it adds zero dependencies.

Reach for Dropzone when upload is a real part of the product. Multiple files, previews, progress, a queue, large files with chunking. You can build all of this yourself, but it takes time and a lot of edge cases.

One more thing: accessibility. I read the v6.3.5 source. The basic keyboard path works because the default message is a real button. But there is no ARIA for progress, no live region for success or errors, and no focus styles in the default CSS. Error text shows only on mouse hover, and in the default setup, the button hides after the first file is added. This is fixable with a custom preview template and a few events, but plan time for it.
