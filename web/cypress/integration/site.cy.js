describe('Just Pij', () => {
  beforeEach(() => {
    cy.setCookie('locale', 'en')
  })

  it('shows the latest Spotify track when available', () => {
    const track = { name: 'Artist - Track', url: 'https://open.spotify.com/track/example' }
    cy.intercept('GET', '/.netlify/functions/spotifyLastPlayed', { lastPlayed: track }).as('spotify')
    cy.visit('/')
    cy.contains('h1', 'Just Pij').should('be.visible')
    cy.wait('@spotify')
    cy.contains('a', track.name).should('have.attr', 'href', track.url)
  })

  it('remembers the selected language across pages and reloads', () => {
    cy.visit('/')
    cy.get('nav a[href="/about/"]').click()
    cy.location('pathname').should('eq', '/about/')
    cy.get('button[aria-label="Українська"]').click()
    cy.get('html').should('have.attr', 'lang', 'uk')
    cy.get('nav a[href="/blog/"]').click()
    cy.location('pathname').should('eq', '/blog/')
    cy.reload()
    cy.get('html').should('have.attr', 'lang', 'uk')
  })

  it('opens an episode from the podcast catalogue', () => {
    cy.visit('/episodes/')
    cy.get('.post__title').first().should('have.attr', 'href').as('episode')
    cy.get('.post__title').first().click()
    cy.get('@episode').then((path) => cy.location('pathname').should('eq', path))
    cy.get('main h1').should('be.visible')
    cy.get('.content').should('not.be.empty')
  })
})
