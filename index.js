var bookmarkName=document.getElementById("bookmarkName")
var bookmarkURL=document.getElementById("bookmarkURL")
var bookmarkList=[]
if (localStorage.getItem("dataArray")!=null) {
    bookmarkList=JSON.parse(localStorage.getItem("dataArray"))
    displayData()
}

function addData() {
    if(valedateUsername()==true && valedateUrl==true){
        var bookmark = {
        name:bookmarkName.value,
        URL:bookmarkURL.value,
    }
    bookmarkList.push(bookmark)
    localStorage.setItem("dataArray",JSON.stringify(bookmarkList))
    clearInputs()
    displayData()
    }
}

function clearInputs() {
    bookmarkName.value=""
    bookmarkURL.value=""
    bookmarkName.classList.remove("is-valid")
    bookmarkURL.classList.remove("is-valid")
}

function displayData() {
    var cartona=""
    for (var i=0;i<bookmarkList.length;i++) {
        cartona +=`
            <tr>
                <td>${i+1}</td>
                <td>${bookmarkList[i].name}</td>
                <td><a href="${bookmarkList[i].URL}" target="_blank"><button type="button" class="btn btn-success"><i class="fa-solid fa-eye pe-2"></i>Visit</button></a></td>
                <td><button type="button" class="btn btn-danger " onclick="deleteData(${i})"><i class="fa-solid fa-trash-can pe-2"></i>Delete</button></td>             </tr>`
    }
    document.getElementById("rowData").innerHTML = cartona
}

function deleteData(index) {
    bookmarkList.splice(index,1)
    displayData(bookmarkList)
    localStorage.setItem("dataArray",JSON.stringify(bookmarkList))
}

function valedateUsername() {
    var usernameRegex=/^[a-z0-9_-]{3,15}$/
    if(usernameRegex.test(bookmarkName.value)==true) {
        bookmarkName.classList.add("is-valid")
        bookmarkName.classList.remove("is-invalid")
        return true
    }else {
        bookmarkName.classList.add("is-invalid")
        bookmarkName.classList.remove("is-valid")
        return false
    }
}

function valedateUrl() {
    var urlRegex=/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/
    if(urlRegex.test(bookmarkURL.value)==true) {
        bookmarkURL.classList.add("is-valid")
        bookmarkURL.classList.remove("is-invalid")
        return true
    }else {
        bookmarkURL.classList.add("is-invalid")
        bookmarkURL.classList.remove("is-valid")
        return false
    }
}