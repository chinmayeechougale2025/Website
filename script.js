document.addEventListener('DOMContentLoaded', () => {

  const articles = [
    {
      title: "The Art of Simplicity",
      content: "<p>Simplicity is the ultimate sophistication...</p>"
    },
    {
      title: "Focus in a Distracted World",
      content: "<p>In a world filled with noise, true focus is rare...</p>"
    },
    {
      title: "Designing Without Color",
      content: "<p>Sometimes grayscale can speak louder than colors...</p>"
    }
  ];

  const homePage = document.getElementById('homePage');
  const aboutPage = document.getElementById('aboutPage');
  const articlePage = document.getElementById('articlePage');
  const postsSection = document.querySelector('.posts');
  const articleContentDiv = document.getElementById('articleContent');
  const backButton = document.getElementById('backBtn');
  const footerYearSpan = document.getElementById('footerYear');
  const homeLink = document.getElementById('homeLink');
  const aboutLink = document.getElementById('aboutLink');

  homeLink.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(homePage);
  });

  aboutLink.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(aboutPage);
  });


  postsSection.addEventListener('click', (e) => {
    const article = e.target.closest('.post');
    if (article) {
      const articleId = article.getAttribute('data-article-id');
      openArticle(articleId);
    }
  });


  backButton.addEventListener('click', () => {
    showPage(homePage);
  });


  function showPage(pageToShow) {
    const allPages = [homePage, aboutPage, articlePage];
    allPages.forEach(page => {
      page.classList.add('hidden');
    });
    pageToShow.classList.remove('hidden');
  }


  function openArticle(id) {
D
    const article = articles[id];
    if (article) {
      articleContentDiv.innerHTML = `<h2>${article.title}</h2>${article.content}`;
      showPage(articlePage);
    } else {
      console.error(`Article with ID ${id} not found.`);
    }
  }
  function setFooterYear() {
    const currentYear = new Date().getFullYear();
    footerYearSpan.textContent = currentYear;
  }

  showPage(homePage);
  setFooterYear();
});
