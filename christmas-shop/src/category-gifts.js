const wrapperCards = document.querySelector(".wrapper-cards");
const modalBackground = document.querySelector(".modal-background");
const buttonClose = document.querySelector(".close-btn");

const url = "./../src/gifts.json";
fetch(url)
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    function createCard(i) {
      const card = document.createElement("div");
      card.classList.add("card");
      wrapperCards.append(card);

      const img = document.createElement("div");
      if (data[i].category === "For Work") {
        img.classList.add("gift-for-work");
      } else if (data[i].category === "For Health") {
        img.classList.add("gift-for-health");
      } else if (data[i].category === "For Harmony") {
        img.classList.add("gift-for-harmony");
      }
      img.classList.add("img-container");
      card.append(img);

      const textCard = document.createElement("div");
      textCard.className = "text-card";
      card.append(textCard);

      const text = document.createElement("h4");
      if (data[i].category === "For Work") {
        text.classList.add("color-text-1");
      } else if (data[i].category === "For Health") {
        text.classList.add("color-text-2");
      } else if (data[i].category === "For Harmony") {
        text.classList.add("color-text-3");
      }
      text.classList.add("text");
      text.textContent = data[i].category;
      textCard.append(text);

      const title = document.createElement("h3");
      title.classList.add("title-3");
      title.textContent = data[i].name;
      textCard.append(title);

      // modal container

      const modalBackground = document.createElement("div");
      modalBackground.classList.add("modal-background", "no-active");
      wrapperCards.append(modalBackground);

      const modalContainer = document.createElement("div");
      modalContainer.classList.add("modal-container");
      modalBackground.append(modalContainer);

      const btnClose = document.createElement("button");
      btnClose.classList.add("close-btn");
      modalContainer.append(btnClose);

      const modalImg = document.createElement("div");
      if (data[i].category === "For Work") {
        modalImg.classList.add("gift-for-work");
      } else if (data[i].category === "For Health") {
        modalImg.classList.add("gift-for-health");
      } else if (data[i].category === "For Harmony") {
        modalImg.classList.add("gift-for-harmony");
      }
      modalImg.classList.add("modal-img");
      modalContainer.append(modalImg);

      const modalDescription = document.createElement("div");
      modalDescription.classList.add("text-card", "description");
      modalContainer.append(modalDescription);

      const titleModal = document.createElement("h4");
      if (data[i].category === "For Work") {
        titleModal.classList.add("color-text-1");
      } else if (data[i].category === "For Health") {
        titleModal.classList.add("color-text-2");
      } else if (data[i].category === "For Harmony") {
        titleModal.classList.add("color-text-3");
      }
      titleModal.classList.add("text");
      titleModal.textContent = data[i].category;
      modalDescription.append(titleModal);

      const nameModal = document.createElement("h3");
      nameModal.classList.add("title-3");
      nameModal.textContent = data[i].name;
      modalDescription.append(nameModal);

      const paragraph = document.createElement("p");
      paragraph.classList.add("text-paragraph", "margin-paragraph-modal");
      paragraph.textContent = data[i].description;
      modalDescription.append(paragraph);

      const containerDescription = document.createElement("div");
      containerDescription.classList.add("container-description");
      modalDescription.append(containerDescription);

      const titleDescription = document.createElement("h4");
      titleDescription.classList.add("text", "margin-text");
      titleDescription.textContent = "Adds superpowers to:";
      containerDescription.append(titleDescription);

      const superpowers = data[i].superpowers;
      for (const [key, value] of Object.entries(superpowers)) {
        const containerSubtitle = document.createElement("div");
        containerSubtitle.classList.add("container-subtitle");
        containerDescription.append(containerSubtitle);

        const subtitle = document.createElement("span");
        subtitle.classList.add("text-paragraph", "subtitle");
        subtitle.textContent = `${key}`;
        containerSubtitle.prepend(subtitle);

        const subtitleValue = document.createElement("span");
        subtitleValue.classList.add("text-paragraph", "subtitle-gap");
        subtitleValue.textContent = `${value}`;
        containerSubtitle.append(subtitleValue);

        let count = Number(`${value}`[1]);

        const containerSnowFlake = document.createElement("div");
        containerSnowFlake.classList.add("container-snowflake");
        containerSubtitle.append(containerSnowFlake);

        for (let a = 0; a < 5; a += 1) {
          const snowflakeOpacity = document.createElement("span");
          snowflakeOpacity.classList.add("snowflake-opacity");
          containerSnowFlake.append(snowflakeOpacity);
        }

        const snowflakeOpacityElement =
          containerSnowFlake.querySelectorAll(".snowflake-opacity");

        for (let j = 0; j < count; j += 1) {
          const snowflake = document.createElement("span");
          snowflake.classList.add("snowflake");
          snowflakeOpacityElement[j].append(snowflake);
        }
      }

      card.addEventListener("click", () => {
        modalBackground.classList.remove("no-active");
        document.body.classList.add("scroll");
      });

      modalBackground.addEventListener("click", () => {
        modalBackground.classList.add("no-active");
        document.body.classList.remove("scroll");
      });

      modalContainer.addEventListener("click", (event) => {
        event.stopPropagation();
      });

      btnClose.addEventListener("click", () => {
        modalBackground.classList.add("no-active");
        document.body.classList.remove("scroll");
      });

      return card;
    }

    function showCards() {
      for (let card = 0; card < 36; card++) {
        createCard(card);
      }
    }
    showCards();

    const all = document.getElementById("all");
    const work = document.getElementById("work");
    const health = document.getElementById("health");
    const harmony = document.getElementById("harmony");

    all.addEventListener("click", (event) => {
      harmony.classList.remove("nav-active");
      harmony.classList.add("tabs");
      work.classList.remove("nav-active");
      work.classList.add("tabs");
      all.classList.add("nav-active");
      all.classList.remove("tabs");
      health.classList.remove("nav-active");
      health.classList.add("tabs");
      wrapperCards.innerHTML = "";
      showCards();
    });

    work.addEventListener("click", (event) => {
      harmony.classList.remove("nav-active");
      harmony.classList.add("tabs");
      work.classList.add("nav-active");
      work.classList.remove("tabs");
      all.classList.remove("nav-active");
      all.classList.add("tabs");
      health.classList.remove("nav-active");
      health.classList.add("tabs");
      wrapperCards.innerHTML = "";
      function showCards() {
        for (let card = 0; card < 12; card++) {
          createCard(card);
        }
      }
      showCards();
    });

    health.addEventListener("click", (event) => {
      harmony.classList.remove("nav-active");
      harmony.classList.add("tabs");
      health.classList.add("nav-active");
      health.classList.remove("tabs");
      work.classList.remove("nav-active");
      work.classList.add("tabs");
      all.classList.remove("nav-active");
      all.classList.add("tabs");
      wrapperCards.innerHTML = "";
      function showCards() {
        for (let card = 12; card < 24; card++) {
          createCard(card);
        }
      }
      showCards();
    });

    harmony.addEventListener("click", (event) => {
      harmony.classList.add("nav-active");
      harmony.classList.remove("tabs");
      health.classList.remove("nav-active");
      health.classList.add("tabs");
      work.classList.remove("nav-active");
      work.classList.add("tabs");
      all.classList.remove("nav-active");
      all.classList.add("tabs");
      wrapperCards.innerHTML = "";
      function showCards() {
        for (let card = 24; card < 36; card++) {
          createCard(card);
        }
      }
      showCards();
    });

  });
