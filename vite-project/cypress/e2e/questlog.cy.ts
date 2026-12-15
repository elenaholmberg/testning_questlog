describe('Questlog', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173');
  });

  it('should display games on the homepage', () => {
    cy.get('h1').should('contain', "Let's-a go!");
    cy.get('.games-grid').should('be.visible');
    cy.get('.games-grid').children().should('have.length.greaterThan', 0);
  });
});
