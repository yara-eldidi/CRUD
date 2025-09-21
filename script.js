let inputName = document.getElementById("name");
let inputEmail = document.getElementById("email");
let inputMobile = document.getElementById("mobile");
let formEmp = document.getElementById("formEmp");

let tableBody = document.querySelector("#example tbody");

class Employee {
    constructor(id, name, email, mobile) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.mobile = mobile;
    }
    showData() {
        Employee.showHtml(this.id, this.name, this.email, this.mobile)
        return this;
    }
    storeEmp() {
        const allData = JSON.parse(localStorage.getItem("employees")) ?? [];
        allData.push({ id: this.id, name: this.name, email: this.email, mobile: this.mobile });
        localStorage.setItem("employees", JSON.stringify(allData))
    }
    static showAllEmp() {
        if (localStorage.getItem("employees")) {
            JSON.parse(localStorage.getItem("employees")).forEach((item) => {
                Employee.showHtml(item.id, item.name, item.email, item.mobile)
            });
        }
    }

    static showHtml(id, name, email, mobile) {
        const trEl = document.createElement("tr");
        trEl.innerHTML = `
                <tr role="row" class="odd">
                <td> ${name} </td>
                <td> ${email} </td>
                <td> ${mobile} </td>
                <td>
                    <button class="btn btn-danger btn-sm delete">Delete</button>
                    <button class="btn btn-info btn-sm edit">Edit</button>
                </td>
            </tr>`

        trEl.querySelector(".delete").addEventListener("click", () => {
            trEl.remove();
            let allData = JSON.parse(localStorage.getItem("employees")) ?? [];
            allData = allData.filter(emp => emp.id !== id);
            localStorage.setItem("employees", JSON.stringify(allData));
        });

        // edit
        trEl.querySelector(".edit").addEventListener("click", () => {
            inputName.value = name;
            inputEmail.value = email;
            inputMobile.value = mobile;

            // remove
            trEl.remove();
            let allData = JSON.parse(localStorage.getItem("employees")) ?? [];
            allData = allData.filter(emp => emp.id !== id);
            localStorage.setItem("employees", JSON.stringify(allData));
        });

        tableBody.appendChild(trEl);

        tableBody.appendChild(trEl);
    }
}

Employee.showAllEmp();
formEmp.addEventListener("submit", (e) => {
    e.preventDefault();
    let id = Math.floor(Math.random() * 1000000);
    let newEmp = new Employee(id, inputName.value, inputEmail.value, inputMobile.value);
    newEmp.showData().storeEmp();
    inputName.value = ''
    inputEmail.value = ''
    inputMobile.value = ''
})