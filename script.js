let images = [
  {src:"https://picsum.photos/400/600?1"},
  {src:"https://picsum.photos/400/520?2"},
  {src:"https://picsum.photos/400/560?3"},
  {src:"https://picsum.photos/400/540?4"}
];

const gallery = document.getElementById("gallery");

function render(list){
  gallery.innerHTML="";
  list.forEach(img=>{
    const div=document.createElement("div");
    div.className="card";
    div.innerHTML=`
      <img src="${img.src}">
      <a class="download" href="${img.src}" download>⬇ Download</a>
    `;
    gallery.appendChild(div);
  });
}

document.getElementById("search").addEventListener("input",e=>{
  const v=e.target.value.toLowerCase();
  render(images.filter(i=>i.src.toLowerCase().includes(v)));
});

function openUpload(){
  document.getElementById("uploadModal").style.display="block";
}

function closeUpload(){
  document.getElementById("uploadModal").style.display="none";
}

function uploadImage(){
  const file=document.getElementById("imgInput").files[0];
  if(!file) return alert("Select image first");
  const url=URL.createObjectURL(file);
  images.unshift({src:url});
  render(images);
  closeUpload();
}

render(images);
