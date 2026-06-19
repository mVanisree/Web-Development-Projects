const key = document.querySelectorAll(".key")

key.forEach(function(e){
    const note = e.getAttribute('data-note')
    const audio = document.getElementById("audio-"+note)
    e.addEventListener('click',function(){
        audio.currentTime=0
        audio.play()
    })
})
