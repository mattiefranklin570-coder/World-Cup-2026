import React, { useState } from 'react'
import './News.css'

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const newsArticles = [
    {
      id: 1,
      title: 'Tournament Format Confirmed',
      category: 'official',
      date: '2026-06-01',
      excerpt: 'FIFA officially confirms the tournament format with 32 teams, 8 groups, and 64 total matches.',
      image: '📋',
    },
    {
      id: 2,
      title: 'Host Nations Ready Infrastructure',
      category: 'venues',
      date: '2026-05-28',
      excerpt: 'USA, Mexico, and Canada complete preparations for the historic first three-nation World Cup.',
      image: '🏗️',
    },
    {
      id: 3,
      title: 'Opening Ceremony Set to Dazzle',
      category: 'event',
      date: '2026-05-25',
      excerpt: 'Plans unveiled for spectacular opening ceremony featuring international artists and performances.',
      image: '🎪',
    },
    {
      id: 4,
      title: 'Top Players Confirmed for Tournament',
      category: 'teams',
      date: '2026-05-20',
      excerpt: 'World\'s best players announce their participation in the 2026 FIFA World Cup.',
      image: '⭐',
    },
    {
      id: 5,
      title: 'Ticket Sales Begin',
      category: 'official',
      date: '2026-05-15',
      excerpt: 'Official ticket sales open with millions of seats available across 12 venues.',
      image: '🎫',
    },
    {
      id: 6,
      title: 'Broadcasting Rights Finalized',
      category: 'event',
      date: '2026-05-10',
      excerpt: 'Major broadcasters secure rights to deliver World Cup action to billions worldwide.',
      image: '📺',
    },
  ]

  const categories = ['all', 'official', 'venues', 'teams', 'event']
  const categoryLabels = {
    all: 'All News',
    official: 'Official',
    venues: 'Venues',
    teams: 'Teams',
    event: 'Events',
  }

  const filteredArticles = selectedCategory === 'all' 
    ? newsArticles 
    : newsArticles.filter(article => article.category === selectedCategory)

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <div className="news">
      <h1>Latest News</h1>
      
      <div className="category-filter">
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {categoryLabels[category]}
          </button>
        ))}
      </div>

      <div className="articles-container">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <article key={article.id} className="news-article">
              <div className="article-image">{article.image}</div>
              <div className="article-content">
                <div className="article-meta">
                  <span className="article-date">{formatDate(article.date)}</span>
                  <span className="article-category">{categoryLabels[article.category]}</span>
                </div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-excerpt">{article.excerpt}</p>
                <a href="#" className="read-more">Read Full Story →</a>
              </div>
            </article>
          ))
        ) : (
          <div className="no-articles">No articles found in this category.</div>
        )}
      </div>
    </div>
  )
}

export default News
