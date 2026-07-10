

let movieUrl =  `https://movie-server-wpsl.onrender.com/api/movies`; 


const spinner = document.getElementById('spinner');

const titleControl= document.getElementById('title');
const imageControl= document.getElementById('image');
const descriptionControl= document.getElementById('description');
const ratingControl= document.getElementById('rating');

const addMovie = document.getElementById('addMovie');
const updateMovie = document.getElementById('updateMovie');
const cancle = document.getElementById('cancle'); 
const movieForm= document.getElementById('movieForm');
const movieContainer = document.getElementById('movieContainer');

const cancel= document.getElementById('cancel');

function setRating(rating){ 
       if(rating>=1 && rating<=4){
          return 'badge-danger'
       }else if(rating>=5 && rating<=8){
         return 'badge-warning';
       }else{ 
         return 'badge-success'
       }
}


function tooltip(){ 
        $(function () {
           $('[data-toggle="tooltip"]').tooltip()
        })
   }


function snackbar(msg,icon){
         swal.fire({ 
              title:msg,
              icon:icon,
              timer:3000
         })
}

function makeApiCall(methodName,url,body=null){ 
        spinner.classList.remove('d-none');
     return fetch(url,{ 
                method:methodName,
                headers:{ 
                     'content-type':'application/json',
                      Auth:'Get token from'
                 },
                 body:body ? JSON.stringify(body):null 
             })                  
          .then(res=> res.json()) 
           
        }

makeApiCall('GET',movieUrl,null)
 .then((movie)=>{
      movieArr = movie.data ;
      createCards(movieArr);
   })
   .catch((err)=>{ 
      snackbar(err,'error'); 
    })
 .finally(()=>{ 
      spinner.classList.add('d-none');
   })


function createCards(arr){ 
     let res = " "; 
   
     arr.forEach((ele)=>{ 
          res +=`<div class="col-md-4 mb-4" id=${ele.id}>
                    <div class="card movieCard h-100">
                         <div class="card-header d-flex justify-content-between  text-warning">
                            <h4>${ele.title}</h4>
                             <h5 class="badge ${setRating(ele.rating)}">${ele.rating}</h5>
                         </div>
                          
                            <div class="card-body">
                                <figure>
                                        <img src="${ele.image}" alt=""> 
                                    <figcaption>
                                           <h4>Description</h4>
                                           <p>${ele.description}</p>
                                    </figcaption>
                                </figure>
                            </div>
                            <div class="card-footer d-flex justify-content-between">
                                <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                                <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Remove</button>
                            </div>
                    </div> 
                </div>`
     }); 

       movieContainer.innerHTML= res ;
}



function  onSubmit(eve){
     eve.preventDefault();
     let newObj ={ 
            title:titleControl.value ,
            image:imageControl.value ,
            description:descriptionControl.value ,
            rating:ratingControl.value ,
            id:Date.now().toString() 
         }
     
      makeApiCall('POST',movieUrl,newObj)
         .then(()=>{ 
               createSingleCard(newObj)
           })    
         .catch((err)=>{ 
            snackbar(err,'error');
           })
         .finally(()=>{ 
            spinner.classList.add('d-none');
         })
} 



function createSingleCard(newObj){ 
     let div= document.createElement('div');
       div.id = newObj.id ; 
       div.className = `col-md-4 mb-4`;
       div.innerHTML= `<div class="card movieCard h-100">
                         <div class="card-header d-flex justify-content-between  text-warning">
                            <h4>${newObj.title}</h4>
                             <h5 class="badge ${setRating(newObj.rating)}">${newObj.rating}</h5>
                         </div>
                          
                            <div class="card-body">
                                <figure>
                                        <img src="${newObj.image}" alt=""> 
                                    <figcaption>
                                           <h4>Description</h4>
                                           <p>${newObj.description}</p>
                                    </figcaption>
                                </figure>
                            </div>
                            <div class="card-footer d-flex justify-content-between ">
                                <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                                <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Remove</button>
                            </div>
                    </div> ` ;

     movieContainer.prepend(div);
    movieForm.reset();             
}
  

function onRemove(ele){ 
        let removeId= ele.closest('.col-md-4').id;
        let removeUrl = `${movieUrl}/${removeId}`;
 

        Swal.fire({
                title: "Are you sure?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
                }).then((result) => {
            if (result.isConfirmed){ 
                
                makeApiCall('DELETE',removeUrl,null)
                 .then(()=>{ 
                      document.getElementById(removeId).remove();  
                 }) 
                 .catch((err)=>{ 
                      snackbar(err,'error');
                 })
                 .finally(()=>{ 
                     spinner.classList.add('d-none');
                   })

                }
        });

         
}

function onEdit(ele){ 
    let editId= ele.closest('.col-md-4').id;
       localStorage.setItem('editId',editId);

    let editObj =movieArr.find(ele=>ele.id==editId);
 
    titleControl.value = editObj.title ;
    imageControl.value = editObj.image ; 
    ratingControl.value = editObj.rating ; 
    descriptionControl.value = editObj.description ; 

    addMovie.classList.add('d-none');
    updateMovie.classList.remove('d-none');
       
    window.scrollTo({top:0,behavior:'smooth'});
    cancel.classList.toggle('d-none');
    
}


function onUpdate(){ 
    let updateId = localStorage.getItem('editId');
    
    let updateUrl =`${movieUrl}/${updateId}`;
    let updateObj ={ 
            title:titleControl.value ,
            image:imageControl.value ,
            description:descriptionControl.value ,
            rating:ratingControl.value ,
            id:updateId 
    }

   makeApiCall('PATCH',updateUrl,updateObj)
    .then(()=>{ 
           updateCard(updateObj);    
           
      })
      .catch((err)=>{ 
         snackbar(err,'error')
      })
      .finally(()=>{ 
              spinner.classList.add('d-none');
      })

}


function updateCard(updateObj){
      let updateId = localStorage.getItem('editId');
      
       let div = document.getElementById(updateId);
             div.innerHTML= `<div class="card movieCard h-100">
                                <div class="card-header d-flex justify-content-between  text-warning">
                                    <h4>${updateObj.title}</h4>
                                    <h5 class="badge ${setRating(updateObj.rating)}">${updateObj.rating}</h5>
                                </div>
                                
                                    <div class="card-body">
                                        <figure>
                                                <img src="${updateObj.image}" alt=""> 
                                            <figcaption>
                                                <h4>Description</h4>
                                                <p>${updateObj.description}</p>
                                            </figcaption>
                                        </figure>
                                    </div>
                                    <div class="card-footer d-flex justify-content-between ">
                                        <button onclick="onEdit(this)" class="btn btn-inline-block btn-outline-primary">Edit</button>
                                        <button onclick="onRemove(this)" class="btn btn-inline-block btn-outline-danger">Remove</button>
                                    </div>
                            </div>`
         
        addMovie.classList.remove('d-none');
        updateMovie.classList.add('d-none');
       
        div.scrollIntoView({block:'center',behavior:"smooth"});
       
        movieForm.reset();
        cancel.classList.toggle('d-none');
     
   }





function updateCancel(){

    addMovie.classList.toggle('d-none');
    updateMovie.classList.toggle('d-none');
    cancel.classList.toggle('d-none');
    movieForm.reset();

}




movieForm.addEventListener('submit', onSubmit);
updateMovie.addEventListener('click', onUpdate);
cancel.addEventListener('click', updateCancel);