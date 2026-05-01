import "./main.css";

const form: HTMLFormElement = document.querySelector("form")!;
const input: HTMLInputElement = document.querySelector("input")!;

let counter = 1;

function handleAddTask() {
  let div = document.createElement("div");
  div.style.width = "540px";
  document.body.appendChild(div);

  form.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    let value = input.value;

    let task = document.createElement("h1");
    task.innerText = counter++ + " " + value;
    task.className = "task";

    let btn = document.createElement("button");
    btn.className = "btn";
    btn.innerText = "❌";

    let hr = document.createElement("hr");

    btn.onclick = () => {
      task.style.display = "none";
      hr.style.display = "none";
      counter = 1;
    };

    task.append(btn);
    div.append(task, hr);
    form.reset();
  });
}

function init() {
  handleAddTask();
}

init();

// form.addEventListener("submit", (e: Event) => {
//     e.preventDefault();
//     let value = input.value;
//     if (counter === 10) {
//       input.disabled = true;
//       alert(`Your limit is finished!`);
//     }
//     if (value) {
//       container.innerHTML += `
//             <div class="head">
//               <li class="flex items-center gap-[30px] justify-between text-[30px] font-[Sekuya] mt-[12px] text-white">${counter++}. <span>${value}</span> <button onclick="this.closest('.head').remove()">❌</button></li>
// 			  <hr />
//             </div>
//             `;

//       form.reset();
//     }if (container.innerHTML === ``) {
//         counter = 0;
//       } else {
//       return;
//     }
//   });
