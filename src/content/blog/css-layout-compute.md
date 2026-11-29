---
title: 'Your browser can do math using CSS layout'
description: 'Grid finds the max, flex adds up a sum, order sorts a list. Modern CSS can read those numbers back. A live demo and my take.'
date: 2026-11-29
kind: post
tags: ['frontend', 'web-standards']
# linkedin: 'https://www.linkedin.com/posts/...'   # add after publishing on LinkedIn
featured: false
draft: false
---

<link rel="stylesheet" href="/blog/css-layout-compute/demo.css">
<div class="lc">
  <p class="lc-warn">Your browser can't divide a length by a length (<code>100cqw / 1px</code>), so the numbers below stay at 0. Open this page in Chrome 140+, Safari 26+ or Firefox 158+.</p>
  <div class="lc-controls">
    <div class="lc-sliders">
      <label class="lc-slider"><i class="lc-a"></i>A <input type="range" min="5" max="60" value="42" data-var="--lc-a"></label>
      <label class="lc-slider"><i class="lc-b"></i>B <input type="range" min="5" max="60" value="18" data-var="--lc-b"></label>
      <label class="lc-slider"><i class="lc-c"></i>C <input type="range" min="5" max="60" value="55" data-var="--lc-c"></label>
      <label class="lc-slider"><i class="lc-d"></i>D <input type="range" min="5" max="60" value="30" data-var="--lc-d"></label>
      <label class="lc-slider"><i class="lc-e"></i>E <input type="range" min="5" max="60" value="12" data-var="--lc-e"></label>
    </div>
    <div class="lc-toggles">
      <label class="lc-auto-label"><input type="checkbox" class="lc-auto"> Auto (pure CSS)</label>
      <label><input type="checkbox" class="lc-xray"> X-ray</label>
    </div>
  </div>
  <div class="lc-panels">
    <section class="lc-panel" aria-label="Max">
      <p class="lc-panel-title">1 · Max</p>
      <p class="lc-panel-note">An <code>auto</code> grid column grows to its widest item.</p>
      <div class="lc-max">
        <div class="lc-bar lc-a">A</div><div class="lc-bar lc-b">B</div><div class="lc-bar lc-c">C</div><div class="lc-bar lc-d">D</div><div class="lc-bar lc-e">E</div>
        <div class="lc-readout"><div class="lc-ruler"></div><div class="lc-out"></div></div>
      </div>
    </section>
    <section class="lc-panel" aria-label="Sum">
      <p class="lc-panel-title">2 · Sum</p>
      <p class="lc-panel-note">A flex row that hugs its content is as wide as all items together.</p>
      <div class="lc-sum">
        <div class="lc-sum-row"><div class="lc-bar lc-a"></div><div class="lc-bar lc-b"></div><div class="lc-bar lc-c"></div><div class="lc-bar lc-d"></div><div class="lc-bar lc-e"></div></div>
        <div class="lc-readout">
          <div class="lc-ruler"></div>
          <div class="lc-calc">
            <div class="lc-out"></div>
            <div class="lc-pct"><span class="lc-a"></span><span class="lc-b"></span><span class="lc-c"></span><span class="lc-d"></span><span class="lc-e"></span></div>
          </div>
        </div>
      </div>
    </section>
    <section class="lc-panel" aria-label="Sort">
      <p class="lc-panel-title">3 · Sort</p>
      <p class="lc-panel-note">Set <code>order</code> from the value. Layout sorts it. Only visually: a screen reader still reads A, B, C, D, E.</p>
      <div class="lc-sort">
        <div class="lc-bar lc-a">A</div><div class="lc-bar lc-b">B</div><div class="lc-bar lc-c">C</div><div class="lc-bar lc-d">D</div><div class="lc-bar lc-e">E</div>
      </div>
    </section>
  </div>
</div>
<script type="module" src="/blog/css-layout-compute/demo.js"></script>

Every number above is computed by layout. JavaScript only passes the slider values in.

The browser already calculates widths, sums and the order of elements on every frame. Modern CSS can now read those numbers back.

Agustin Capeletto shows how to use layout as a compute engine in [Computing with CSS Layout](https://noscript.ing/compute).

## How it works

An `auto` grid column grows to its widest item. That is a max.

A flex row that hugs its content is as wide as all items together. That is a sum.

Set `order` from a value, and layout sorts the list.

## Reading the result

A query container stretches to the column width. Inside it, `round(100cqw / 1px)` turns that width into a number. `@property` with `<integer>` stores it. You can then reuse it as `width`, `order` or `grid-column`.

```css
@property --result { syntax: '<integer>'; inherits: true; initial-value: 0; }

.readout { container-type: inline-size; }
.readout > * { --result: round(100cqw / 1px); }
```

## Is it fast?

Comparing 50 numbers with plain `calc()` takes 2,450 comparisons. Layout skips the formula per pair. In the author's Chrome tests, sorting 300 numbers took 3.2 ms with layout vs 36.8 ms with plain `calc()`.

## The catch

You can use the result only inside the container that measured it, so the markup gets nested. Length divided by length needs Chrome 140+, Safari 26+ or Firefox 158+.

## My take

This is an experiment, not a production pattern. One thing I'd watch: `order` sorts only what you see. The DOM order stays the same, so keyboard and screen reader users get the unsorted list. If the order carries meaning, it belongs in the markup.

Still, it's a great way to see what layout really does under the hood.
