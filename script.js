let classes = [];
let block1 = {}
let block2 = {}
let block3 = {}
let block4 = {}
let block5 = {}

fetch('./classes.json')
    .then(response => response.json())
    .then(data => {
        classes = data.classes
        console.log(data)
    })
    .catch(error => console.error(error))


function renderDay(day) {
    const class1 = classes[0];
    const class2 = classes[1];
    const class3 = classes[2];
    const class4 = classes[3];
    const class5 = classes[4];
    const class6 = classes[5];
    const class7 = classes[6];

    if (day == 1) {
        block1 = class1;
        block2 = class2;
        block3 = class3;
        block4 = class5;
        block5 = class6;
    } else if (day == 2) {
        block1 = class4;
        block2 = class1;
        block3 = class2;
        block4 = class7;
        block5 = class5;
    } else if (day == 3) {
        block1 = class3;
        block2 = class4;
        block3 = class1;
        block4 = class6;
        block5 = class7;
    } else if (day == 4) {
        block1 = class2;
        block2 = class3;
        block3 = class4;
        block4 = class5;
        block5 = class6;
    } else if (day == 5) {
        block1 = class1;
        block2 = class2;
        block3 = class3;
        block4 = class7;
        block5 = class5;
    } else if (day == 6) {
        block1 = class4;
        block2 = class1;
        block3 = class2;
        block4 = class6;
        block5 = class7;
    } else if (day == 7) {
        block1 = class3;
        block2 = class4;
        block3 = class7;
        block4 = class5;
        block5 = class6;
    }

    const selected = [block1, block2, block3, block4, block5];

    for (let i = 1; i < 6; i++) {
        const block = document.getElementById(`block${i}`);
        const className = block.querySelector('.className');
        const teacher = block.querySelector('.teacher');
        const subject = block.querySelector('.subject');
        const roomNumber = block.querySelector('.roomNumber');
        className.innerHTML = selected[i - 1].className;
        teacher.innerHTML   = selected[i - 1].teacher;
        subject.innerHTML = selected[i - 1].subjectArea;
        roomNumber.innerHTML = selected[i - 1].roomNumber;
        block.style.backgroundColor = selected[i - 1].color;
    }
}





document.getElementById("day1").addEventListener('click', () => renderDay(1));
document.getElementById("day2").addEventListener('click', () => renderDay(2));
document.getElementById("day3").addEventListener('click', () => renderDay(3));
document.getElementById("day4").addEventListener('click', () => renderDay(4));
document.getElementById("day5").addEventListener('click', () => renderDay(5));
document.getElementById("day6").addEventListener('click', () => renderDay(6));

document.getElementById("day7").addEventListener('click', () => renderDay(7));
