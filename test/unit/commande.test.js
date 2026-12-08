const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande – paiement simulé (stub)", () => {
  it("valide la commande (statut PAYEE) quand le paiement est accepté", async () => {
    // Arrange
    const lignes = [{ name: "Tajine de Safi", price: 250, quantity: 2 }];
    const paiement = {
      debiter: sinon.stub().resolves({ ok: true, statut: "PAYEE" })
    };

    // Act
    const commande = await passerCommande(lignes, { ville: "Rabat", codes: [] }, paiement);

    // Assert
    expect(paiement.debiter.calledOnce).to.be.true;
    expect(commande.statut).to.equal("PAYEE");
  });

  it("refuse la commande (statut REFUSEE) quand le paiement est refusé", async () => {
    // Arrange
    const lignes = [{ name: "Tajine de Safi", price: 250, quantity: 2 }];
    const paiement = {
      debiter: sinon.stub().resolves({ ok: false, statut: "REFUSEE" })
    };

    // Act
    const commande = await passerCommande(lignes, { ville: "Rabat", codes: [] }, paiement);

    // Assert
    expect(paiement.debiter.calledOnce).to.be.true;
    expect(commande.statut).to.equal("REFUSEE");
  });
});