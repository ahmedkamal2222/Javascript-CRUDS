var bookMarkInput = document.getElementById("bookmarkName");
var bookMarkURLInput = document.getElementById("bookmarkURL");
var tableContent = document.getElementById("tableContent");

// var productCategory = document.getElementById("productCategory");
// var productDesc = document.getElementById("productDesc");
// var productImg = document.getElementById("productImg");
// var rowData = document.getElementById("rowData");
// var searchInput = document.getElementById("searchInput");
// var addBtn = document.getElementById("addButton");
// var updateBtn = document.getElementById("updateButton");


var bookMarks;
if (localStorage.getItem('bookMarks') != null) {

  bookMarks= JSON.parse(localStorage.getItem('bookMarks'))
  DisplayContent();
}
else {
  bookMarks = [];
}


function AddBookMarks() {
  var bookmark = {
    name : bookMarkInput.value,
    url : bookMarkURLInput.value
  }

  bookMarks.push(bookmark);

  localStorage.setItem('bookMarks', JSON.stringify(bookMarks));
  DisplayContent();
  ClearForm();


}

function ClearForm() {
  bookMarkInput.value="";
  bookMarkURLInput.value="";
  

}

function DisplayContent() {

  var cartona = ``;
  for (var i = 0; i < bookMarks.length; i++) {
    cartona+= `<tr>
            <td>${i+1}</td>
            <td>${bookMarks[i].name}</td>
            <td><a href="${bookMarks[i].url}" target="_blank"><button class="btn btn-visit"><i class="fa-solid fa-eye pe-2"></i>Visit</button></a></td>
            <td><button onclick="DeleteBookMark(${i})" class="btn btn-delete pe-2"><i class="fa-solid fa-trash-can"></i>Delete</button></td>
          </tr>`
  }

  tableContent.innerHTML = cartona;
}

function DeleteBookMark(deleteIndex) {

  bookMarks.splice(deleteIndex,1);
  localStorage.setItem('bookMarks',JSON.stringify(bookMarks));
  DisplayContent();
}

// function SearchProduct() {
//   var searchResult = [];
//   for (i=0;i < productList.length; i++) {
//     if (productList[i].name.toLowerCase().includes(searchInput.value.toLowerCase())){

//       searchResult.push(productList[i]);
//     }
//   }
//   DisplayContent(searchResult);
// }

// var currentIndex;

// function UpdateProduct(productIndex) {

//   productName.value=productList[productIndex].name;
//   productPrice.value=productList[productIndex].price;
//   productCategory.value=productList[productIndex].category;
//   productDesc.value=productList[productIndex].desc;
//   addBtn.classList.add("d-none");
//   updateBtn.classList.remove("d-none");
  
//   currentIndex = productIndex;
// }

// function AddUpdatedProduct() {
  
//   productList[currentIndex].name = productName.value;
//   productList[currentIndex].price = productPrice.value;
//   productList[currentIndex].category = productCategory.value;
//   productList[currentIndex].desc = productDesc.value;

//   localStorage.setItem('products', JSON.stringify(productList));
//   ClearForm();
//   DisplayContent(productList);
  
//   addBtn.classList.remove("d-none");
//   updateBtn.classList.add("d-none");
// }