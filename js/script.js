const tabs = document.querySelectorAll(".page__tab");

for (let i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("pointerdown", event => {
    const tabContent = document.querySelector(".page__tab-content");
    event.target.classList.add("page__tab_active");

    switch (event.target.dataset.id) {
      case "0":
        tabContent.src = "tabs/archecture.html";
        break;
      case "1":
        tabContent.src = "tabs/inside.html";
        break;
      case "2":
        tabContent.src = "tabs/travel.html";
        break;
      case "3":
        tabContent.src = "tabs/interview.html";
        break;
      case "4":
        tabContent.src = "tabs/puctures.html";
    }

    for (const tab of tabs) {
      if (tab !== event.target) {
        tab.classList.remove("page__tab_active");
      }
    }
  });
}