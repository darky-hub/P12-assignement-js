let params = new URLSearchParams(window.location.search);
let id = params.get('id')
console.log(id)

let products=
fetch(`data/smartphones/products.json`)
.then(res => res.json())
.then(data => {
  console.log(data);
  products = data.products;


  //role:de faire une boucle afin de checker a chaque fois si l'id de la liste de produit est bon 
  //parametre: l'id/liste de produit
  //return : rien cela afficheras juste les bon details 
  products.forEach(tel=>{
    // si le tel qu ej'ai dans la main a l'id quim'interesse 
    if(tel.id == id){
        afficheLeProduit(tel)
    }
       // il s'affiche dans la page 
  })

})

// ROle : Afficher le bon telephone dans le documnent

// parametre : elle a besoin du telephone
function afficheLeProduit(tel){
// je vais chercher dans le doccument l'endoit ou je veux afficher mon template
let  section = document.querySelector(".product-layout")

  let template= ` <section class="product-gallery" aria-label="Images du produit">
        <div class="product-main-image">
          <img src="${tel.thumbnail}" >
        </div>
        <div class="product-thumbnails" aria-label="Autres vues du produit">
          <img src="" >
        </div>
      </section>

      <section class="product-summary">
        <p class="product-brand">${tel.brand}</p>
        <h1 id="product-title">${tel.title}</h1>

        <div class="product-rating" aria-label="Note : 2,83 sur 5">
          <span class="rating-stars" aria-hidden="true">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <i class="fa-regular fa-star"></i>
          </span>
          <span>${tel.rating}</span>
        </div>

        <p class="product-price">${tel.price}</p>
        <p class="product-availability"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> ${tel.stock}</p>
        <p class="product-short-description">${tel.description}</p>

        <div class="product-purchase">
          <div class="product-quantity">
            <label for="quantity">Quantité</label>
            <input id="quantity" name="quantity" type="number" min="1" max="25" value="1">
          </div>
          <button class="button button-primary product-add-button" type="button">
            <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i>
            Ajouter au panier
          </button>
        </div>
        <p class="product-reference">Référence produit : 121</p>
      </section>`

      // j'affiche dans le doc
      section.innerHTML += template
}