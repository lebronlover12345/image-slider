// Variables

let nextBtn = document.querySelector('.next')
let prevBtn = document.querySelector('.prev')

let slider = document.querySelector('.slider')
let sliderList = document.querySelector('.slider .list')
let thumbnail = document.querySelector('.thumbnail')
let thumbnailItems = document.querySelector('.item')

//Function for next button
nextBtn.onclick = function () {
    moveSlider('next')
}

//Function for prev button
prevBtn.onclick = function () {
    moveSlider('prev')
}

//Function for moveSlider

function moveSlider(direction) {
    let sliderItems = sliderList.querySelectorAll('.item')
    let thumbnailItems = document.querySelectorAll('.thumbnail .item')

    if (direction === 'next') {
        sliderList.appendChild(sliderItems[0])
        thumbnail.appendChild(thumbnailItems[thumbnailItems.length[0]])
        slider.classList.add('next')
    } else{
        sliderList.prepend(sliderItems[sliderItems.length - 1])
        thumbnail.prepend(thumbnailItems[thumbnailItems.length - 1])
        slider.classList.add('prev')
    }

    slider.addEventListener('animationed', function() {
        if (direction === 'next'){
            slider.classList.remove('next')
        } else {
            slider.classList.remove('prev')
        }
    }, {once: true})// rmove the even listener after it's triggered once
}




