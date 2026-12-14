// // // // // function setup() {
// // // // //     createCanvas(800, 500);
// // // // // }

// // // // // function draw() {
// // // // //     background(200);
// // // //     // 1. point
// // // //     // point(200, 200)
// // // //     // 2. line
// // // //     // line(200, 200, 300, 300)
// // // //     // 3. traingle
// // // //     // triangle(100, 200, 300, 400, 150, 450)
// // // //     // 4. rectangle
// // // //     // rect(500, 200, 100, 100)
// // // //     // rect(500, 200, 200, 100)
// // // //     // 5. circle
// // // //     // ellipse(600, 300, 100, 100)
// // // // //  }

// // // // function setup() {
// // // //     createCanvas(800, 500);
// // // // }


// // // // function draw() {
// // // //     background(200);
// // // //     // stroke and color
// // // //     fill(132, 100, 34, 200) // inside color
// // // //     stroke(255, 0, 0, 255) // RGB opacity
// // // //     strokeWeight(5) // border width
// // // //     ellipse(100, 200, 100, 100)
// // // //     stroke(0, 255, 0)
// // // //     ellipse(250, 200, 100, 100)
// // // //     ellipse(400, 200, 100, 100)
// // // //     stroke(0, 0, 255)
// // // //     ellipse(550, 200, 100, 100)
// // // //     ellipse(700, 200, 100, 100)
// // // // }


// // // function draw(){
// // //     fill(255);
// // //     ellipse(mouseX, mouseY, 50, 50)
// // // }

// // // function getRandomArbitrary(min, max){
// // //     return Math.random() * (max - min) + min
// // // }

// // // function draw(){
// // //     r = getRandomArbitrary(0, 255);
// // //     g = getRandomArbitrary(0, 255);
// // //     b = getRandomArbitrary(0, 255);
// // //     fill(r, g, b);
// // //     ellipse(mouseX, mouseY, 50, 50)
// // // }

// // let shahrukh_img;

// // function setup(){
// //     createCanvas(800, 500);
// //     shahrukh_img = loadImage('images/shahrukh.png')
// // }

// // function draw(){
// //     // images and videos(webcam)
// //     image(shahrukh_img, 100, 100, 100, 100)
// //     image(shahrukh_img, mouseX, mouseY, 100, 100, 100, 100)
// // }

// let capture;
// function setup(){
//     createCanvas(800, 500);
//     capture = createCapture(VIDEO)
//     capture.hide()
// }

// function draw(){
//     // images and videos(webcam)
//     image(capture, 0, 0, 800, 600);
// }
