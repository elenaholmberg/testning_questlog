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
    cy.get('img[alt="completed.png"]').click();

    cy.get('img[alt="completed.png"]').parent().should('have.class', 'active');

    cy.get('.game-card-link').should('have.length.greaterThan', 0);

    cy.get('.game-card-link').each(($game) => {
      cy.wrap($game)
        .contains('p', 'Status:')
        .find('.value')
        .should('have.text', 'completed');
    });
  });
});
