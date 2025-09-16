const btns = document.getElementsByClassName("set-card__add")

for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", () => {
    const orderNum = +prompt("nechta zakaz qlasan");
    const overallSum = orderNum * 45000;
    const conf = confirm(`${orderNum} ta set ${overallSum} boladi`);
    if (conf) {
      alert("qabul qilindi");
    } else {
      alert("chichqo");
    }
  });
}
