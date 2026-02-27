let panier = JSON.parse(localStorage.getItem("panier")) || [];

function ajouterPanier(nom, prix) {

    let produitExistant = panier.find(p => p.nom === nom);

    if(produitExistant){
        produitExistant.quantite++;
    } else {
        panier.push({nom, prix, quantite: 1});
    }

    localStorage.setItem("panier", JSON.stringify(panier));
    alert("Produit ajouté au panier !");
}

function afficherPanier() {

    let tbody = document.getElementById("panier-body");
    let totalGeneral = 0;
    tbody.innerHTML = "";

    panier.forEach((produit, index) => {

        let totalProduit = produit.prix * produit.quantite;
        totalGeneral += totalProduit;

        tbody.innerHTML += `
        <tr>
            <td>${produit.nom}</td>
            <td>${produit.prix}$</td>
            <td>
                <input type="number" min="1" value="${produit.quantite}" 
                onchange="modifierQuantite(${index}, this.value)">
            </td>
            <td>${totalProduit}$</td>
            <td>
                <button onclick="supprimerProduit(${index})">Supprimer</button>
            </td>
        </tr>
        `;
    });

    document.getElementById("total-general").innerText =
        "Total : " + totalGeneral + "$";
}

function modifierQuantite(index, nouvelleQuantite){
    panier[index].quantite = parseInt(nouvelleQuantite);
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
}

function supprimerProduit(index){
    panier.splice(index, 1);
    localStorage.setItem("panier", JSON.stringify(panier));
    afficherPanier();
}

function viderPanier(){
    localStorage.removeItem("panier");
    panier = [];
    afficherPanier();
}