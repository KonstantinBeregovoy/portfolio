---
title: 'inert is not disabled. And 13 more HTML attributes worth using'
description: 'inert blocks interaction with form fields. But unlike disabled, it does not stop their values from being sent.'
date: 2026-12-12
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7537594124972023809/
carousel:
  label: 'inert is not disabled. And 13 more HTML attributes worth using'
  slides:
    - src: /blog/html-attributes-worth-using/slide-01.webp
      alt: 'HTML attributes worth using. Forms, resource loading and element state without extra JavaScript. 14 attributes, what they do and why.'
    - src: /blog/html-attributes-worth-using/slide-02.webp
      alt: 'inert is not disabled. Disabled: no interaction, values are not sent. Inert: no interaction, values are still sent.'
    - src: /blog/html-attributes-worth-using/slide-03.webp
      alt: 'Forms: form puts the submit button outside the form, novalidate and formnovalidate turn off built-in validation, autofocus opens a modal with the field focused.'
    - src: /blog/html-attributes-worth-using/slide-04.webp
      alt: 'Mobile keyboard: autocapitalize, enterkeyhint and spellcheck.'
    - src: /blog/html-attributes-worth-using/slide-05.webp
      alt: 'Loading and media: fetchpriority, poster and accept.'
    - src: /blog/html-attributes-worth-using/slide-06.webp
      alt: 'Content and state: contenteditable, hidden, translate.'
    - src: /blog/html-attributes-worth-using/slide-07.webp
      alt: 'The full list: inert, autocapitalize, form, fetchpriority, enterkeyhint, poster, contenteditable, spellcheck, novalidate, formnovalidate, hidden, autofocus, translate, accept.'
    - src: /blog/html-attributes-worth-using/slide-08.webp
      alt: 'My take: at Payouts we used inert behind our own modals. Then we moved to dialog with showModal(). Now the browser does it for us.'
featured: false
---

inert blocks interaction with form fields. But unlike disabled, it does not stop their values from being sent. Fields inside an inert block still go to the server with the form.

Here are 14 attributes that replace a bit of JavaScript. Each one is a script you don't have to write, test, and maintain.

## Forms

inert blocks an element and all its children. One attribute on the parent instead of disabled on every field. Typical case: `<main inert>` while a modal is open.

form links a button, input, select, or textarea to a form by its id. The submit button can live outside the form.

novalidate turns off built-in validation for the whole form. formnovalidate does it for one submit button. Useful for legacy projects or custom validation.

autofocus moves focus to a field when it appears. Put it inside a dialog, and the modal opens with the email field focused. No JavaScript.

## Mobile keyboard

`autocapitalize="off"` starts the keyboard in lowercase. Good for a field that takes a login, email, or phone.

enterkeyhint changes the Enter key label: "send" on a password field, "search" in a search box.

`spellcheck="false"` turns off spell check where it only gets in the way, like a login.

## Loading and media

`fetchpriority="high"` for the hero image, "low" for images below the fold. Also works on link and script.

poster shows an image on a video before playback, not an empty box.

accept limits the file picker to the types you need.

## Content and state

contenteditable makes any element editable without JavaScript.

hidden applies the browser's display: none. The element stays hidden even if CSS fails to load.

`translate="no"` keeps a product name safe from auto-translation.

## My take

At Payouts, we blocked the background under our own modals with inert. Later we moved to dialog with `showModal()`, and now the browser does it for us. Moving to native dialog meant less custom code to maintain and out-of-the-box accessibility. Just remember: inert blocks the user, not the server.
