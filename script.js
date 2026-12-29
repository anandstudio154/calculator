let exp = "";
const heading = document.getElementById("exp");
const btn = document.getElementsByTagName("button");
for (let i = 0; i < btn.length; i++) {
    btn[i].addEventListener("click", function () {
        const content = btn[i].textContent;
        if (content === "C") {
            heading.textContent = "";
            exp = "";
        }
        else if (content === "=") {
            try {
                const result = String(eval(exp));
                heading.textContent = result;
                exp = result;
            }
            catch (error) {
                exp = "";
                heading.textContent = exp;
            }
        }
        else {
            exp += content;
            heading.textContent = exp;
        }
    })
}