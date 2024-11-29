const wrapperCards = document.querySelector(".wrapper-cards");
const url = "./../src/gifts.json";
fetch(url)
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    const indexArr = data.map((__, index) => index);
    console.log(indexArr);
    const sortIndex = indexArr.sort(() => Math.random() - 0.5);
    console.log(sortIndex);

    function createCard(i) {

      const card = document.createElement("div");
      card.className = "card";
      wrapperCards.append(card);

      const img = document.createElement("div");
      if (data[i].category === "For Work") {
        img.classList.add("gift-for-work");
      }
      if (data[i].category === "For Health") {
        img.classList.add("gift-for-health");
      }
      if (data[i].category === "For Harmony") {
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
      }
      if (data[i].category === "For Health") {
        text.classList.add("color-text-2");
      }
      if (data[i].category === "For Harmony") {
        text.classList.add("color-text-3");
      }
      text.classList.add("text");
      text.textContent = data[i].category;
      textCard.append(text);

      const title = document.createElement("h4");
      title.classList.add("title-3");
      title.textContent = data[i].name;
      textCard.append(title);

      return card;
    }

    function randomCards() {
      for (let card = 0; card < 4; card++) {
        let i = Math.floor(Math.random() * 36);
        const card = createCard(i);
      }
    }
    randomCards();
  });
