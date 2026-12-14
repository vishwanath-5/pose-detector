let capture;
let posenet = null;
let noseX, noseY;
let reyeX, reyeY;
let leyeX, leyeY;
let singlePose, skeleton;
let actor_img;
let specs, smoke;

// function setup(){
//     createCanvas(800, 500);
//     capture = createCapture(VIDEO)
//     capture.hide()

//     posenet = ml5.poseNet(capture, modelLoaded);
//     posenet.on('pose', receivedPoses)
// }

// // function receivedPoses(poses){
// //     console.log(poses);
// //     if(poses.length>0){
// //         singlePose = poses[0].pose;
// //         noseX = singlePose.nose.x * (800 / capture.width);
// //         noseY = singlePose.nose.y * (500 / capture.height);
// //         reyeX = singlePose.rightEye.x * (800 / capture.width);
// //         reyeY = singlePose.rightEye.y * (500 / capture.height);
// //         leyeX = singlePose.leftEye.x * (800 / capture.width);
// //         leyeY = singlePose.leftEye.y * (500 / capture.height);
        
// //     }
// //     console.log(noseX + ' '+ noseY)
// // }

// // function modelLoaded(){
// //     console.log('Model has loaded')
// // }

// // function draw(){
// //     // images and videos(webcam)
// //     image(capture, 0, 0, 800, 500);
// //     fill(255, 0, 0)
// //     ellipse(noseX, noseY, 30, 30)
// //     ellipse(reyeX, reyeY, 30, 30)
// //     ellipse(leyeX, leyeY, 30, 30)
    
// // }

// // function receivedPoses(poses){
// //     console.log(poses);
// //     if(poses.length>0){
// //         singlePose = poses[0].pose;
// //     }
// //     console.log(noseX + ' '+ noseY)
// // }

// // function modelLoaded(){
// //     console.log('Model has loaded')
// // }

// // function draw(){
// //     // images and videos(webcam)
// //     image(capture, 0, 0, 800, 500);
// //     fill(255, 0, 0)
// //     if(singlePose){
// //         for(let i=0; i<singlePose.keypoints.length; i++){
// //             ellipse(singlePose.keypoints[i].position.x* (800 / capture.width), singlePose.keypoints[i].position.y* (500 / capture.height), 25, 25)
// //         }
// //     }
// // }

// function receivedPoses(poses){
//     console.log(poses);
//     if(poses.length>0){
//         singlePose = poses[0].pose;
//         skeleton = poses[0].skeleton;
//     }
//     console.log(noseX + ' '+ noseY)
// }

// function modelLoaded(){
//     console.log('Model has loaded')
// }

// function draw(){
//     // images and videos(webcam)
//     image(capture, 0, 0, 800, 500);
//     fill(255, 0, 0)
//     if(singlePose){
//         for(let i=0; i<singlePose.keypoints.length; i++){
//             ellipse(singlePose.keypoints[i].position.x * (800 / capture.width), singlePose.keypoints[i].position.y * (500 / capture.height), 25, 25)
//         }
//         stroke(255, 255, 255)
//         strokeWeight(5)
//         for(let j=0; j<skeleton.length; j++){
//             line(skeleton[j][0].position.x * (800 / capture.width), skeleton[j][0].position.y * (500 / capture.height), skeleton[j][1].position.x * (800 / capture.width), skeleton[j][1].position.y * (500 / capture.height))
//         }
//     }
// }

function setup(){
    createCanvas(800, 500);
    capture = createCapture(VIDEO)
    capture.hide()

    posenet = ml5.poseNet(capture, modelLoaded);
    posenet.on('pose', receivedPoses)

    actor_img = loadImage('images/shahrukh.png');
    specs = loadImage('images/spects.png');
    smoke = loadImage('images/cigar.png');
}


function receivedPoses(poses){
    console.log(poses);
    if(poses.length>0){
        singlePose = poses[0].pose;
        skeleton = poses[0].skeleton;
    }
    console.log(noseX + ' '+ noseY)
}

function modelLoaded(){
    console.log('Model has loaded')
}

function draw(){
    // images and videos(webcam)
    image(capture, 0, 0, 800, 500);
    fill(255, 0, 0)
    if(singlePose){
        for(let i=0; i<singlePose.keypoints.length; i++){
            ellipse(singlePose.keypoints[i].position.x * (800 / capture.width), singlePose.keypoints[i].position.y * (500 / capture.height), 25, 25)
        }
        stroke(255, 255, 255)
        strokeWeight(5)
        for(let j=0; j<skeleton.length; j++){
            line(skeleton[j][0].position.x * (800 / capture.width), skeleton[j][0].position.y * (500 / capture.height), skeleton[j][1].position.x * (800 / capture.width), skeleton[j][1].position.y * (500 / capture.height))
        }
        // image(actor_img, singlePose.nose.x * (800 / capture.width)-150, singlePose.nose.y * (500 / capture.height)-200, 300, 300)
        // image(specs, singlePose.nose.x * (800 / capture.width)-140, singlePose.nose.y * (500 / capture.height)-190, 300, 300)
        // image(smoke, singlePose.nose.x * (800 / capture.width)-140, singlePose.nose.y * (500 / capture.height)+50, 150, 150)
    }
}