const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const NEWS_API_KEY = '0c0f2c2a8dc04ae3b676e3ee16bdbaa3';
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

const publicDir = path.join(__dirname, 'public');

const cssContent = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: Georgia, 'Times New Roman', serif;
    background: #f8f8f8;
    color: #333;
  }

  .top-bar {
    background: #c00;
    color: white;
    padding: 8px 0;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
  }

  .header {
    background: white;
    border-bottom: 3px solid #c00;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  }

  .header-content {
    max-width: 1400px;
    margin: 0 auto;
    padding: 20px;
  }

  .logo {
    font-size: 48px;
    font-weight: 900;
    color: #c00;
    text-align: center;
    margin-bottom: 15px;
    font-family: 'Times New Roman', serif;
    letter-spacing: 2px;
  }

  .tagline {
    text-align: center;
    font-size: 12px;
    color: #666;
    margin-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .nav-bar {
    display: flex;
    justify-content: center;
    gap: 0;
    border-top: 1px solid #e0e0e0;
    border-bottom: 1px solid #e0e0e0;
    background: #f9f9f9;
  }

  .nav-btn {
    padding: 12px 24px;
    border: none;
    background: transparent;
    color: #333;
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    border-right: 1px solid #e0e0e0;
    font-family: Arial, sans-serif;
  }

  .nav-btn:last-child {
    border-right: none;
  }

  .nav-btn:hover {
    background: white;
    color: #c00;
  }

  .nav-btn.active {
    background: #c00;
    color: white;
  }

  .container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 20px;
  }

  .main-layout {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 30px;
    margin-top: 20px;
  }

  .featured-section {
    background: white;
    padding: 20px;
    border: 1px solid #ddd;
  }

  .featured-article {
    margin-bottom: 30px;
    padding-bottom: 30px;
    border-bottom: 2px solid #e0e0e0;
  }

  .featured-article:last-child {
    border-bottom: none;
    margin-bottom: 0;
    padding-bottom: 0;
  }

  .article-image {
    width: 100%;
    height: 400px;
    object-fit: cover;
    margin-bottom: 15px;
    border: 1px solid #ddd;
  }

  .article-category {
    color: #c00;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 8px;
    font-family: Arial, sans-serif;
  }

  .article-title {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 12px;
    line-height: 1.3;
    color: #000;
  }

  .article-excerpt {
    font-size: 16px;
    line-height: 1.6;
    color: #555;
    margin-bottom: 15px;
  }

  .article-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: #999;
    font-family: Arial, sans-serif;
  }

  .article-date {
    font-weight: 600;
  }

  .read-full {
    color: #c00;
    text-decoration: none;
    font-weight: 700;
    text-transform: uppercase;
    font-size: 12px;
    letter-spacing: 0.5px;
  }

  .read-full:hover {
    text-decoration: underline;
  }

  .sidebar {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .sidebar-section {
    background: white;
    border: 1px solid #ddd;
    padding: 15px;
  }

  .sidebar-title {
    font-size: 14px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 15px;
    padding-bottom: 10px;
    border-bottom: 2px solid #c00;
    font-family: Arial, sans-serif;
  }

  .sidebar-article {
    padding: 12px 0;
    border-bottom: 1px solid #eee;
  }

  .sidebar-article:last-child {
    border-bottom: none;
  }

  .sidebar-article-title {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.4;
    color: #333;
    margin-bottom: 5px;
  }

  .sidebar-article-title:hover {
    color: #c00;
  }

  .sidebar-article-date {
    font-size: 11px;
    color: #999;
    font-family: Arial, sans-serif;
  }

  .secondary-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 30px;
  }

  .secondary-card {
    background: white;
    border: 1px solid #ddd;
    padding: 15px;
  }

  .secondary-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    margin-bottom: 12px;
  }

  .secondary-title {
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 8px;
    line-height: 1.3;
    color: #000;
  }

  .secondary-excerpt {
    font-size: 14px;
    color: #666;
    line-height: 1.5;
    margin-bottom: 10px;
  }

  .ad-space {
    background: #f0f0f0;
    border: 2px dashed #ccc;
    padding: 40px;
    text-align: center;
    color: #999;
    font-family: Arial, sans-serif;
  }

  @media (max-width: 1024px) {
    .main-layout {
      grid-template-columns: 1fr;
    }
    .secondary-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 768px) {
    .nav-bar {
      flex-wrap: wrap;
    }
    .secondary-grid {
      grid-template-columns: 1fr;
    }
    .article-title {
      font-size: 24px;
    }
    .article-image {
      height: 250px;
    }
  }
`;

const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Symbi Times - Latest Breaking News</title>
    <style>${cssContent}</style>
</head>
<body>
    <div class="top-bar">Breaking News: Stay Updated with Latest Headlines from Around the World</div>
    
    <div class="header">
        <div class="header-content">
            <div class="logo">SYMBI TIMES</div>
            <div class="tagline">Your Trusted Source for News</div>
            <div class="nav-bar">
                <button class="nav-btn active" onclick="loadNews('general')" data-category="general">Home</button>
                <button class="nav-btn" onclick="loadNews('technology')" data-category="technology">Technology</button>
                <button class="nav-btn" onclick="loadNews('business')" data-category="business">Business</button>
                <button class="nav-btn" onclick="loadNews('health')" data-category="health">Health</button>
                <button class="nav-btn" onclick="loadNews('science')" data-category="science">Science</button>
                <button class="nav-btn" onclick="loadNews('sports')" data-category="sports">Sports</button>
                <button class="nav-btn" onclick="loadNews('entertainment')" data-category="entertainment">Entertainment</button>
            </div>
        </div>
    </div>

    <div class="container">
        <div class="main-layout">
            <div class="featured-section" id="featured-news"></div>
            <div class="sidebar">
                <div class="sidebar-section">
                    <div class="sidebar-title">Trending Now</div>
                    <div id="trending-news"></div>
                </div>
                <div class="sidebar-section ad-space">
                    Advertisement Space
                </div>
            </div>
        </div>
        
        <div class="secondary-grid" id="secondary-news"></div>
    </div>

    <script>
        async function loadNews(category = 'general') {
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.category === category) {
                    btn.classList.add('active');
                }
            });

            try {
                const response = await fetch(\`/api/news?category=\${category}\`);
                const data = await response.json();
                const articles = data.articles;

                // Featured articles (first 2)
                const featured = document.getElementById('featured-news');
                featured.innerHTML = articles.slice(0, 2).map(article => \`
                    <div class="featured-article">
                        <img class="article-image" 
                             src="\${article.urlToImage || 'https://via.placeholder.com/800x400/cccccc/666666?text=News+Image'}" 
                             alt="\${article.title}"
                             onerror="this.src='https://via.placeholder.com/800x400/cccccc/666666?text=News+Image'">
                        <div class="article-category">\${category}</div>
                        <h2 class="article-title">\${article.title}</h2>
                        <p class="article-excerpt">\${article.description || 'Click to read the full story and stay informed about the latest developments.'}</p>
                        <div class="article-meta">
                            <span class="article-date">\${new Date(article.publishedAt).toLocaleDateString('en-US', { 
                                weekday: 'long',
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                            })}</span>
                            <a href="\${article.url}" target="_blank" class="read-full">Read Full Story →</a>
                        </div>
                    </div>
                \`).join('');

                // Trending sidebar (next 5)
                const trending = document.getElementById('trending-news');
                trending.innerHTML = articles.slice(2, 7).map(article => \`
                    <div class="sidebar-article">
                        <a href="\${article.url}" target="_blank" style="text-decoration: none; color: inherit;">
                            <div class="sidebar-article-title">\${article.title}</div>
                            <div class="sidebar-article-date">\${new Date(article.publishedAt).toLocaleDateString()}</div>
                        </a>
                    </div>
                \`).join('');

                // Secondary grid (remaining)
                const secondary = document.getElementById('secondary-news');
                secondary.innerHTML = articles.slice(7, 16).map(article => \`
                    <div class="secondary-card">
                        <img class="secondary-image" 
                             src="\${article.urlToImage || 'https://via.placeholder.com/400x200/cccccc/666666?text=News'}" 
                             alt="\${article.title}"
                             onerror="this.src='https://via.placeholder.com/400x200/cccccc/666666?text=News'">
                        <div class="article-category">\${category}</div>
                        <h3 class="secondary-title">\${article.title}</h3>
                        <p class="secondary-excerpt">\${(article.description || '').substring(0, 100)}...</p>
                        <a href="\${article.url}" target="_blank" class="read-full">Read More →</a>
                    </div>
                \`).join('');

            } catch (error) {
                console.error('Error loading news:', error);
                document.getElementById('featured-news').innerHTML = '<p>Failed to load news. Please try again.</p>';
            }
        }

        loadNews();
    </script>
</body>
</html>
`;

require('fs').mkdirSync(publicDir, { recursive: true });
require('fs').writeFileSync(path.join(publicDir, 'index.html'), htmlContent);

app.get('/api/news', async (req, res) => {
    try {
        const { category = 'general' } = req.query;
        const response = await axios.get(NEWS_API_URL, {
            params: {
                country: 'us',
                category,
                apiKey: NEWS_API_KEY
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching news:', error);
        res.status(500).json({ error: 'Failed to fetch news' });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'));
});

app.listen(port, () => {
    console.log(`📰 Symbi Times running on http://localhost:${port}`);
});