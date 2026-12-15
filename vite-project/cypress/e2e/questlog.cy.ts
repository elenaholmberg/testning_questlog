describe('Questlog', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  // Test 1 – Kontrollera att spelen visas
  it('should display games on the homepage', () => {
    cy.get('h1').should('contain', "Let's-a go!");
    cy.get('.games-grid').should('be.visible');
    cy.get('.games-grid').children().should('have.length.greaterThan', 0);
  });

  // Test 2 – Kontrollera filtrering på Completed
  it('should only display completed games', () => {
    cy.intercept('GET', '**/games?status=completed').as('getCompleted');

    cy.get('.game-card-link').should('have.length.greaterThan', 0);

    cy.get('img[alt="completed.png"]').click();

    cy.wait('@getCompleted');

    cy.get('img[alt="completed.png"]').parent().should('have.class', 'active');

    cy.get('.game-card-link').should(($games) => {
      expect($games.length).to.be.greaterThan(0);

      $games.each((index, game) => {
        const status = Cypress.$(game)
          .find('p:contains("Status:") .value')
          .text();

        expect(status).to.equal('completed');
      });
    });
  });

  // Test 3 – Återställ filtreringen
  it('should display all games after resetting the filter', () => {
    cy.get('.game-card-link').then(($games) => {
      const totalGames = $games.length;

      cy.get('img[alt="completed.png"]').click();

      cy.get('.game-card-link').should('have.length.lessThan', totalGames);

      cy.get('img[alt="mario-button"]').click();

      cy.get('img[alt="mario-button"]').parent().should('have.class', 'active');

      cy.get('.game-card-link').should('have.length', totalGames);
    });
  });

  // Test 4 – Öppna ett spels detaljsida
  it('should open the correct game details page', () => {
    cy.intercept('GET', '**/api/elena/games/*').as('getGame');

    cy.get('.game-card-link')
      .first()
      .find('h4')
      .invoke('text')
      .then((gameTitle) => {
        cy.get('.game-card-link').first().click();

        cy.wait('@getGame');

        cy.url().should('include', '/games/');

        cy.get('.game-details-page h1').should('have.text', gameTitle);
      });
  });

  // Test 5 – Förhindra att ett spel sparas utan titel
  it('should prevent adding a game without a title', () => {
    cy.visit('http://localhost:5173/add-game');

    cy.get('#platform').type('Nintendo Switch');

    cy.get('button[type="submit"]').click();

    cy.get('#title').should('have.value', '');

    cy.get('#title').should('match', ':invalid');

    cy.url().should('include', '/add-game');
  });
});
