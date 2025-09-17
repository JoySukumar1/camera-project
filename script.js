let stream;

const start = document.getElementById('start');
const stop = document.getElementById('stop');
const video_preview = document.getElementById('video_preview');


start.onclick = async () => {

    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    video_preview.srcObject = stream;

    start.disabled = true;
    stop.disabled = false;
};


stop.onclick = () =>{

    stream.getTracks().forEach(track => track.stop());

    video_preview.srcObject = null;

    start.disabled = false;
    stop.disabled = true;
};