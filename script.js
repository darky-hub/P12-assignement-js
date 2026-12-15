
 // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`)
.then(res => res.json())
.then(data => {
  console.log(data);
  products = data.products;
})
  //role : affiche les cards dynamique dans le HTML 
  //Parametre:Data, tableau de produits 
  //return:rien, affiche les produits 
 
  function produitCards(products) {
    let section = 
  products.forEach(produit => {
   let template = `
  <a>
href="${products.images}
  <h2>${products.title}  
  <p>${products.price}
</a>
`
})
} 
