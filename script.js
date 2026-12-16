
 // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
const folderName = "smartphones";
let products=
fetch(`data/${folderName}/products.json`)
.then(res => res.json())
.then(data => {
  console.log(data);
  products = data.products;
  produitCards(data.products)

let btn = document.querySelectorAll(".favorite-button")

    btn.forEach(button => {
      button.addEventListener('click',()=>{
        let carte = button.closest(".product-card")
          carte.classList.toggle("is-favorite")
      })
    })



})





  //role : affiche les cards dynamiquement
  //Parametre:Data, tableau de produits 
  //return:rien, affiche les produits 
 let section = document.getElementById("productsContainer")
  function produitCards(products) {
    document.getElementById("productsContainer")
  products.forEach(produit => {
   let template = `
  <article class="product-card">
          <a href="product.html?id=${produit.id}" class="product-link">
            <div class="product-image">
              <img src="${produit.thumbnail}">

            </div>
            <div class="product-info">
              <p class="product-brand">${produit.brand}</p>
              <h3>${produit.title}</h3>
              <p class="product-description">${produit.description}</p>
              <div class="product-meta flex align-center space-between">
                <span class="product-rating"><i class="fa-solid fa-star" aria-hidden="true"></i> ${produit.rating}</span>
                <span class="product-stock">${produit.stock}</span>
              </div>
              <p class="product-price">${produit.price}</p>
            </div>
          </a>
          <!-- Boutton des favoris -->
          <div class="favorite-button-wrapper hidden">
            <button class="favorite-button" type="button" aria-label="Ajouter iPhone 5s aux favoris">
              <i class="fa-regular fa-heart" aria-hidden="true"></i>
              <i class="fa-solid fa-heart hidden" aria-hidden="true"></i>
            </button>
          </div>
        </article>
`
 section.innerHTML += template

})
} 
