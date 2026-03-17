document.addEventListener('DOMContentLoaded', function () {
    // 
    const formationBtn = document.getElementById('formationBtn');
    const formationDropdown = document.getElementById('formationDropdown');
    const certificationBtn = document.getElementById('certificationBtn');
    const certificationDropdown = document.getElementById('certificationDropdown');
    const parcoursBtn = document.getElementById('parcoursBtn');
    const parcoursDropdown = document.getElementById('parcoursDropdown');


    function closeOtherDropdowns(currentDropdown) {
        const allDropdowns = [formationDropdown, certificationDropdown, parcoursDropdown];
        const allButtons = [formationBtn, certificationBtn, parcoursBtn];

        allDropdowns.forEach(dropdown => {
            if (dropdown !== currentDropdown && dropdown.classList.contains('active')) {
                dropdown.classList.remove('active');
            }
        });

        allButtons.forEach(button => {
            if (button !== document.activeElement && button.classList.contains('active')) {
                button.classList.remove('active');
            }
        });
    }

    formationBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeOtherDropdowns(formationDropdown);
        formationDropdown.classList.toggle('active');
        formationBtn.classList.toggle('active');
    });

    certificationBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeOtherDropdowns(certificationDropdown);
        certificationDropdown.classList.toggle('active');
        certificationBtn.classList.toggle('active');
    });

    parcoursBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeOtherDropdowns(parcoursDropdown);
        parcoursDropdown.classList.toggle('active');
        parcoursBtn.classList.toggle('active');
    });

    //  .image-box
    const boxes = document.querySelectorAll('.image-box');
    boxes.forEach(box => {
        const toggleBtn = box.querySelector('.toggle-btn');
        const extraText = box.querySelector('.extra-text');
        let isOpen = false;

        toggleBtn.addEventListener('click', () => {
            if (isOpen) {
                extraText.style.maxHeight = '0';
                toggleBtn.textContent = '▼';
            } else {
                extraText.style.maxHeight = extraText.scrollHeight + 'px';
                toggleBtn.textContent = '▲';
            }
            isOpen = !isOpen;
        });
    });

    // .image-box-2
    const boxes2 = document.querySelectorAll('.image-box-2');
    boxes2.forEach(box => {
        const toggleBtn2 = box.querySelector('.toggle-btn-2');
        const extraText = box.querySelector('.extra-text-2');
        let isOpen = false;

        toggleBtn2.addEventListener('click', () => {
            if (isOpen) {
                extraText.style.maxHeight = '0';
                toggleBtn2.textContent = '▼';
            } else {
                extraText.style.maxHeight = extraText.scrollHeight + 'px';
                toggleBtn2.textContent = '▲';
            }
            isOpen = !isOpen;
        });
    });

    // MENU MOBILE
    window.toggleMenu = function () {
        const menu = document.getElementById("mobileMenu");
        menu.classList.toggle("show");
    };
});
