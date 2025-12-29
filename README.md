# Frontend Mentor - Bookmark landing page solution

This is a solution to the [Bookmark landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/bookmark-landing-page-5d0b588a9edda32581d29158). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [My approach](#my-approach)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the newsletter form is submitted if:
  - The input field is empty
  - The email address is not formatted correctly

### Screenshot

![](./screenshot.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS modules
- Flexbox
- CSS Grid
- Mobile-first workflow
- React
- SASS

### My approach

For this project I decided to attempt a more professional workflow/system. I could have had this project done in a much shorter time with how I have tackled previous projects, but I decided I wanted to begin completing projects in the most professional manor I can. To do this I decided on creating a React project, as I want to become proficient in React, but starting to use CSS modules for the styling to local scope styles onto components.

### What I learned

#### CSS Modules

CSS modules scope locally, a `.module.css` - or in this project as I use SASS, a `.module.scss` - file is imported to the component's JSX file, with it's only concern being the elements in the content of the JSX file, therefore preventing style conflicts across the whole project.

#### CSS Grid to maintain a height

CSS Grid can be used to maintain a consistent height between transitioned carousel items.

Initially I was using `position: absolute` in the feature section to transition the different slides into the same space and it worked. Until I moved onto the next section below, and when I rendered the download section it appeared behind the slides of the feature section. I could have set a fixed height on the feature section to overcome this - however I found the solution of using CSS Grid solved this problem without having to set a fixed height. This keeps the required space of the tallest slide, even if it is not the active tab.

### Continued development

- I will work on cleaner and clearer CSS/SASS, including improved semantic variable names and sorted styles.
- Use of 'utility classes' for those common, reused style rules.
- Improved Git workflow - when to commit changes and what the commit messages actually contain.

## Author

- Frontend Mentor - [@s2i61m97o](https://www.frontendmentor.io/profile/s2i61m97o)
- Twitter - [@mattyjsimmo](https://www.twitter.com/mattyjsimmo)
