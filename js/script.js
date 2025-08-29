var addBtn = document.querySelector('#addBtn');
var siteName = document.querySelector('#siteName')
var siteUrl = document.querySelector("#siteUrl")
var fixedBox = document.querySelector('#fixedBox')
var closeIcon = document.querySelector('.fa-xmark')

console.log(addBtn)
closeIcon.addEventListener('click',function(){
    fixedBox.classList.replace('d-flex','d-none')
  
})
addBtn.addEventListener('click',addBookmark)
var bookmarkList ;
if(localStorage.getItem('bookmarkArr')!==null){
    bookmarkList = JSON.parse(localStorage.getItem('bookmarkArr'))
    displayBookmark()
}
else{
    bookmarkList =[]
}
function addBookmark(){
    console.log('added')
    var bookmarkObj ={
        siteName:siteName.value,
        siteUrl:siteUrl.value,
        id:crypto.randomUUID()
    }
   if(validateInput(siteName.id,siteName.value)&&validateInput(siteUrl.id,siteUrl.value)){
    console.log(bookmarkObj)
    bookmarkList.push(bookmarkObj)
    localStorage.setItem('bookmarkArr',JSON.stringify(bookmarkList))
    console.log(bookmarkList)
    displayBookmark()
    clearInputs()
   }
   else{
    fixedBox.classList.replace('d-none','d-flex')
   }
}

var users =[{name:'aya',id:1},{name:'sara',id:2}]

users.forEach(function(value,index){
    console.log('value',value);
    console.log('index',index)
})

function displayBookmark(){
    var cartoona =''
    bookmarkList.forEach(function(value,index){
        cartoona+=`
        <tr>
        <td>${index+1}</td>
        <td class="text-capitalize">${value.siteName}</td>
        <td><a class="btn btn-visit m-1 p-2" href=${value.siteUrl} target="_blank"><i class="fa-solid fa-eye pe-2"></i>Visit</a></td>
        <td><button class="btn btn-delete m-1 p-2"onclick='deleteBookmark("${value.id}")'><i class="fa-solid fa-trash-can pe-2"></i>Delete</button></td>
        </tr>
        `
    })
    document.querySelector('#bookmark-content').innerHTML = cartoona
}

function deleteBookmark(id){
    console.log(id)
    var foundedIndex = bookmarkList.findIndex(function(item){
        return item.id == id
    })
    console.log(foundedIndex)
    bookmarkList.splice(foundedIndex,1)
    localStorage.setItem('bookmarkArr',JSON.stringify(bookmarkList))
    displayBookmark()
}

var selectedInputs = document.querySelectorAll('.selectedInput')

console.log(selectedInputs)
for(var i=0 ;i<selectedInputs.length;i++){
    selectedInputs[i].addEventListener('input',function(e){
       var inputId = e.target.id;
       var inputValue =e.target.value;
       validateInput(inputId,inputValue)
    })
    
}
 function validateInput(id,value){
    // console.log(id,value)
    var regex ={
        siteName:/^[A-Z][a-z]{3,10}$/,
        siteUrl:/^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)$/

    }
    var ele = document.getElementById(id)
    console.log(ele)
   if(regex[id].test(value)==true){
    console.log('match')
    ele.classList.add('is-valid')
    ele.classList.remove('is-invalid')
    ele.nextElementSibling.classList.replace('d-block','d-none')
 return true;
   }
   else{
    console.log('no match')
    ele.classList.add('is-invalid')
    ele.classList.remove('is-valid')
    ele.nextElementSibling.classList.replace('d-none','d-block')
return false;
   }

 }

 function clearInputs(){
    siteName.value='',
    siteUrl.value='',
    siteName.classList.remove('is-valid')
    siteUrl.classList.remove('is-valid')
 }

