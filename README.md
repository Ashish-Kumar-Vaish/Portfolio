# Portfolio

This is a portfolio website built with React and Vite. It showcases my skills, experience, and projects. The website is responsive and optimized for mobile devices.

## Live Demo

You can visit the live demo [here](https://Ashish-Kumar-Vaish.github.io/Portfolio/).

## Features

- Responsive design for mobile and desktop
- Lazy loading for images
- Customizable colors and gradients
- Customizable typography
- Customizable social links
- Customizable hero, about, projects, tech stack, and contact sections

## Customization

You can customize the website by modifying the `src/data/data.json` file. The available sections and their properties are as follows:

### Hero Section

- `name`: The name of the person.
- `title`: The title of the person.
- `subtitle`: The subtitle of the person.
- `cta`: An array of objects representing the CTA (Call to Action) buttons. Each object should have a `text` property for the button text and a `link` property for the link URL.
- `socialLinks`: An object representing the social links. The object should have keys for the social platforms and values for the corresponding URLs.

### About Section

- `bio`: The biography of the person.
- `experience`: An array of objects representing the person's experience. Each object should have properties for `title`, `period`, `company`, and `description`.
- `education`: An array of objects representing the person's education. Each object should have properties for `degree`, `year`, `institution`, and `description`.

### Projects Section

- `projects`: An array of objects representing the projects. Each object should have properties for `id`, `title`, `description`, `technologies`, `images`, and `links`.

### Tech Stack Section

- `tech`: An array of objects representing the technologies. Each object should have properties for `name`, `icon`, and `style`.

### Contact Section

- `title`: The title of the contact section.
- `subtitle`: The subtitle of the contact section.
- `email`: The email address of the contact section.
- `location`: The location of the contact section.
- `socialLinks`: An object representing the social links. The object should have keys for the social platforms and values for the corresponding URLs.
