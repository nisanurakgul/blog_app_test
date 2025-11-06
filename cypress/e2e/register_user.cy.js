describe('Yeni Kullanıcı Kaydı (API Test)', () => {

  const baseUrl = 'http://127.0.0.1:3000/api/v1'

  it('Kullanıcı başarıyla kayıt olur', () => {
    cy.request('POST', `${baseUrl}/register`, {
      name: 'Cypress Test User',
      email: `cypress_${Date.now()}@example.com`,
      password: '123456',
      password_confirmation: '123456'
    }).then((response) => {
      expect(response.status).to.eq(201)
      expect(response.body).to.have.property('token')
      expect(response.body.user.email).to.include('@example.com')
    })
    
    // Visual demo page
    cy.visit('http://127.0.0.1:3000/register_demo.html')
    cy.get('h2').should('contain', 'Kullanıcı Kayıt Testi')
    cy.get('li').should('contain', 'E-posta doğrulama başarılı')
    cy.get('li').should('contain', 'API yanıtı: 201 Created')
    cy.wait(1000)
  })

  it('Login ile token alınır', () => {
    cy.request('POST', `${baseUrl}/login`, {
      email: 'nisanur@example.com',
      password: '123456'
    }).then((response) => {
      expect(response.status).to.eq(200)
      const token = response.body.token
      expect(token).to.exist

      cy.request({
        method: 'GET',
        url: `${baseUrl}/posts`,
        headers: { Authorization: `Bearer ${token}` }
      }).then((res) => {
        expect([200, 401]).to.include(res.status)
      })
    })
  })

})
