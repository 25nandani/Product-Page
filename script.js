const productimg = document.getElementById("product-image");
const controls = document.querySelector(".controls");
const buttons = document.querySelectorAll(".btn");
 

controls.addEventListener("click", function (event) { //event deligation
  if (evet.target.classList.contains("btn")) {

    buttons.forEach((btn, index) => {
      btn.classList.remove("active");  // change active color

      if (btn === event.target) {
          productimg.src = `images/image${index + 1}.png`;
           btn.classList.add("active");
      }
    });
  }
});
