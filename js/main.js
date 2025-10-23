var bookmarkName = document.querySelector("#bookmarkName");
var bookmarkUrl = document.querySelector("#bookmarkUrl");
var submitBtn = document.querySelector("#submitBtn");
var layerAlert = document.querySelector("#layerAlert");
var closeBtn = document.querySelector("#closeBtn");
var tableContent = document.querySelector("#tableContent");

var bookmarkList = JSON.parse(localStorage.getItem("bookmarks")) || [];
showbookmarks();

// submit btn
submitBtn.addEventListener("click", function () {
  var bookmarkNameVal = bookmarkName.value;
  var bookmarkUrlVal = bookmarkUrl.value;

  if (bookmarkNameVal == "" && bookmarkUrlVal == "") {
    layerAlert.classList.remove("d-none");
  } else {
    var bookMark = {
      name: bookmarkNameVal,
      url: bookmarkUrlVal,
    };

    // check vaild data
    var isValidData = validData();

    if (isValidData) {
      bookmarkList.push(bookMark);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
      clear();
      showbookmarks();
    } else {
      layerAlert.classList.remove("d-none");
    }
  }
});
// check valid data
function validData() {
  if (validName() && validURL()) {
    return true;
  } else {
    return false;
  }
}

function validName() {
  var regexName = /^\w{3,}$/;

  if (regexName.test(bookmarkName.value)) {
    bookmarkName.classList.add("is-valid");
    bookmarkName.classList.remove("is-invalid");
    return true;
  } else {
    bookmarkName.classList.add("is-invalid");
    bookmarkName.classList.remove("is-valid");
    return false;
  }
}

function validURL() {
  var regexUrl =
    /^(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})$/;

  if (regexUrl.test(bookmarkUrl.value)) {
    bookmarkUrl.classList.add("is-valid");
    bookmarkUrl.classList.remove("is-invalid");
    return true;
  } else {
    bookmarkUrl.classList.add("is-invalid");
    bookmarkUrl.classList.remove("is-valid");
    return false;
  }
}

// close layer
closeBtn.addEventListener("click", function () {
  layerAlert.classList.add("d-none");
});

// show bookmark
function showbookmarks() {
  var cartona = "";

  for (var i = 0; i < bookmarkList.length; i++) {
    console.log(bookmarkList[i].url);

    cartona += `<tr>
              <td>${i + 1}</td>
              <td>${bookmarkList[i].name}</td>
              <td><button class="btn btn-success" onclick = 'visitBookmark("${
                bookmarkList[i].url
              }")'>Visit</button></td>
              <td><button class="btn btn-danger" onclick = "deleteBookmark('${i}')">Delete</button></td>
            </tr>`;
  }
  tableContent.innerHTML = cartona;
}

function visitBookmark(url) {
  window.open(url);
}

function deleteBookmark(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
  showbookmarks();
}

function clear() {
  bookmarkName.value = null;
  bookmarkUrl.value = null;
  bookmarkName.classList.remove("is-valid");
  bookmarkUrl.classList.remove("is-valid");
}

bookmarkName.addEventListener("keyup", validName);
bookmarkUrl.addEventListener("keyup", validURL);
