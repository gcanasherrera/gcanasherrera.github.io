// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-about",
          title: "about",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/about/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-science",
          title: "science",
          description: "Testing gravity and the dark sector with Euclid, and making sure we can trust the answer.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/science/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "All my publications in reverse chronological order, including Euclid Consortium papers.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-software",
          title: "software",
          description: "Open-source software for precision cosmology.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/software/";
          },
        },{id: "nav-outreach",
          title: "outreach",
          description: "Public engagement, science communication, and community involvement.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/outreach/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-becoming-senior-without-losing-your-younger-self",
        
          title: "Becoming senior without losing your younger self",
        
        description: "On growing into seniority while staying true to the principles that brought you here",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/becoming-senior/";
          
        },
      },{id: "post-international-day-of-women-and-girls-in-science",
        
          title: "International Day of Women and Girls in Science",
        
        description: "Few (personal) thoughts on this special day",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/women-in-stem/";
          
        },
      },{id: "news-i-39-ve-been-awarded-a-nwo-veni-grant",
          title: 'I&amp;#39;ve been awarded a NWO Veni grant',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_veni/";
            },},{id: "news-i-39-ve-been-awarded-a-netherlands-escience-center-fellowship",
          title: 'I&amp;#39;ve been awarded a Netherlands eScience Center Fellowship',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_escience_fellowship/";
            },},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/general-relativity/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%61%6E%61%73%68%65%72%72%65%72%61@%73%74%72%77.%6C%65%69%64%65%6E%75%6E%69%76.%6E%6C", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/Guadalupe.Canas.Herrera.1", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-2796-2149", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/gcanasherrera", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
