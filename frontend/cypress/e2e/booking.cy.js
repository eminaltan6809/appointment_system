describe('Appointment Booking Flow', () => {
    it('should allow a user to book an appointment', () => {
        // Visit the homepage
        cy.visit('/');

        // Check if doctors are loaded
        cy.contains('Dr. House').should('be.visible');
        cy.contains('Dr. Wilson').should('be.visible');

        // Select Dr. House
        cy.contains('Dr. House').parents('.card').click();

        // Check if form is visible
        cy.contains('Book with Dr. House').should('be.visible');

        // Fill the form
        cy.get('input[placeholder="John Doe"]').type('Jane Doe');
        cy.get('input[type="datetime-local"]').type('2023-12-25T10:00');

        // Submit
        cy.contains('Confirm Booking').click();

        // Check for success message
        cy.on('window:alert', (str) => {
            expect(str).to.equal('Appointment booked successfully!');
        });

        // Should return to list view
        cy.contains('Dr. House').should('be.visible');
    });
});
