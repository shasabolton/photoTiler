//do new function that makes canvas then save canvas as jpeg




var paramsDiv = document.getElementById("params");
var imagesDiv = document.getElementById("imagesDiv");
var widthInput = document.getElementById("widthInput");
var heightInput = document.getElementById("heightInput");
var marginInput = document.getElementById("marginInput");
var rowsInput = document.getElementById("rowsInput");
var colsInput = document.getElementById("colsInput");
var dpiInput = document.getElementById("dpiInput");
var canvas;
var downloadLink = document.getElementById("downloadLink");

/*function makeImage(src){
  paramsDiv.style.display = "none";
  //imagesDiv.style.width = widthInput.value/25.4 * dpiInput.value + "px";
  document.body.style.width = widthInput.value/25.4 * dpiInput.value + "px";
  console.log(imagesDiv.style.width);
  for(var i = 0; i< document.getElementById("rowsInput").value; i++){
    var rowDiv = document.createElement("rowDiv");
    rowDiv.style.display = "block";   
    //imagesDiv.append(rowDiv);
    document.body.append(rowDiv);
    for(var j = 0; j< document.getElementById("colsInput").value; j++){
      var image = document.createElement("img");
      image.style.display = "inline-block";
      var width = (widthInput.value - 4* marginInput.value - 2)/colsInput.value;
      image.style.width = width/25.4 * dpiInput.value + "px";
      console.log(image.style.width);
      image.style.margin = marginInput.value/25.4*dpiInput.value +"px";
      rowDiv.append(image);
      image.src = src;
    }   
  }
}*/



function makeImage(src){
  const image = new Image(); // Using optional size for image
  image.src = src;
  image.onload = makeTiling; // Draw when image has loaded
}



function makeTiling(){
  var image = this;
  canvas = document.createElement("canvas");
  document.body.append(canvas);
  var ctx = canvas.getContext("2d");
  var margin = marginInput.value/25.4*dpiInput.value;
  canvas.width = widthInput.value/25.4 * dpiInput.value;
  canvas.height = heightInput.value/25.4 * dpiInput.value;
  var aspectRatio = image.naturalHeight/image.naturalWidth;
  var imageWidth = (widthInput.value/colsInput.value -  2* marginInput.value)/25.4*dpiInput.value;
  var imageHeight = imageWidth*aspectRatio;
  if((imageHeight+margin*2)*rowsInput.value>canvas.height){
    alert("too High");
    var imageHeight = (heightInput.value/rowsInput.value - 2* marginInput.value)/25.4*dpiInput.value;
    imageWidth = imageHeight/aspectRatio;
  }
  console.log("aspect: ",aspectRatio, "canvas.width: ",canvas.width, "imageWidth: ", imageWidth);
  ctx.fillStyle = "white";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  
  for(var i = 0; i< colsInput.value; i++){
    var x = margin + (margin*2 + imageWidth)*(i); 
    for(var j = 0; j< rowsInput.value; j++){
      var y = margin + (margin*2 + imageHeight)*(j);
      console.log("x: ",x,"y: ",y);
      ctx.drawImage(image, x,y,imageWidth, imageHeight);
    }   
  }
  
}


function download() {
    var dt = canvas.toDataURL('image/jpeg');
    this.href = dt;
};
downloadLink.addEventListener('click', download, false);


document.getElementById('fileInput').onchange = function (evt) {
 
  var tgt = evt.target || window.event.srcElement,
        files = tgt.files;
    
    // FileReader support
    if (FileReader && files && files.length) {
        var fr = new FileReader();
        fr.onload = function () {
            makeImage(fr.result);
        }
        fr.readAsDataURL(files[0]);
    }
    
    // Not supported
    else {
        // fallback -- perhaps submit the input to an iframe and temporarily store
        // them on the server until the user's session ends.
    }
}