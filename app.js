const content = document.querySelector(".content");

content.style.display = "flex";
content.style.alignItems = "center";
content.style.justifyContent = "center";
content.gap = "20px";

const card = document.createElement("div");
card.style.border = "1px solid block";
card.style.padding = "20px";
card.style.borderRadius = "4px";

const img = document.createElement("img");
img.setAttribute("src", "./twitter.svg");
img.setAttribute("with", "100px");
img.setAttribute("height", "100px");
img.style.display = "block";
img.style.margin = "0 auto";

card.appendChild(img);

content.appendChild(card);

const title = document.createElement("h2")
title.textContent = "Twitter";
title.style.textTransform = "uppercase";
title.style.textAlign = "center";


const text = document.createElement('p');
text.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate";

text.style.textAlign = "center";
text.style.width = "200px";

const button = document.createElement("button");
button.textContent = "read more";
