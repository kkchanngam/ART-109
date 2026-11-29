
const webcamVid = document.querySelector("#webcam");

async function startWebcam() {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        })

        webcamVid.srcObject = stream;

    } catch (error) {
        console.log("error opeing webcam");
    }

}

startWebcam();