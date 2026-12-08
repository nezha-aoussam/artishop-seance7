const { expect } = require("chai");
const { calculerTotal, verifierQuantite } = require("../../src/panier");

describe("Panier – tests unitaires (TC01 à TC06)", () => {
  let tajine;

  beforeEach(() => {
    tajine = { name: "Tajine de Safi", price: 250, stock: 12 };
  });

  // TC01 : quantité minimale valide = 1
  it("TC01 - accepte la quantité minimale valide (1)", () => {
    expect(() => verifierQuantite(1, tajine.stock)).to.not.throw();
  });

  // TC02 : limite haute valide = 12
  it("TC02 - accepte la quantité égale au stock max (12)", () => {
    expect(() => verifierQuantite(12, tajine.stock)).to.not.throw();
  });

  // TC03 : quantité invalide = 0
  it("TC03 - refuse une quantité nulle (0)", () => {
    expect(() => verifierQuantite(0, tajine.stock)).to.throw(RangeError);
  });

  // TC04 : dépassement de stock = 13
  it("TC04 - refuse une quantité supérieure au stock (13)", () => {
    expect(() => verifierQuantite(13, tajine.stock)).to.throw(RangeError);
  });

  // TC05 : 2 tajines à 250 MAD + livraison Rabat (35 MAD) = 535 MAD
  it("TC05 - calcule le total avec 2 tajines et livraison à Rabat (535 MAD)", () => {
    const lignes = [{ ...tajine, quantity: 2 }];
    const total = calculerTotal(lignes, { ville: "Rabat", codes: [] });
    expect(total).to.equal(535);
  });

  // TC06 : livraison offerte dès 1000 MAD après remise
  it("TC06 - offre la livraison quand le montant après remise atteint 1000 MAD", () => {
    const lignes = [{ ...tajine, quantity: 4 }];
    const total = calculerTotal(lignes, { ville: "Rabat", codes: [] });
    expect(total).to.equal(1000);
  });
  // TC07 : RAMADAN20 répété deux fois ne doit s'appliquer qu'une seule fois
  it("TC07 - applique RAMADAN20 une seule fois même s'il est saisi deux fois", () => {
    const lignes = [{ ...tajine, quantity: 2 }]; // 500 MAD
    const total = calculerTotal(lignes, {
      ville: "Rabat",
      codes: ["RAMADAN20", "RAMADAN20"]
    });
    expect(total).to.equal(435); // 500 * 0.8 + 35 = 435
  });
});